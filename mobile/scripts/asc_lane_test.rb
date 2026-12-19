# Exercise the actual Fastfile from fastlane's real working directory, without gems,
# credentials, network or artifacts. Stop exactly at the upload boundary.
require "json"
require "fileutils"
require "open3"
$LOADED_FEATURES << "spaceship.rb"

module UI
  def self.user_error!(message)
    raise message
  end
end
module Spaceship
  module ConnectAPI
    class << self
      attr_accessor :token, :app, :builds
    end
    class Token
      attr_reader :text, :expiration, :key_raw
      attr_accessor :in_house
      def initialize(in_house:)
        @in_house = in_house
        refresh!
      end
    end
    class App
      def self.find(_bundle); ConnectAPI.app; end
    end
    class Build
      def self.all(**options)
        expected = { "1.0.0" => "17", "1.0.6" => "26" }
        raise "Unsafe lookup" unless expected.fetch(options[:version]) == options[:build_number] && options[:processing_states] == "VALID"
        ConnectAPI.builds
      end
    end
  end
end
class UploadBoundary < StandardError; end
# Only the IPC boundary is stubbed. The real adapter must reject unsafe results.
module Open3
  def self.capture3(python, script, flag)
    raise "Unsafe auth command" unless python == "test-python" && File.file?(script) && flag == "--token-for-pipe"
    [JSON.generate(token: "dummy.jwt.signature", expiration: Time.now.to_i + 1140), "", Struct.new(:success?).new(true)]
  end
end
class LaneHarness
  attr_reader :options, :review_called
  attr_accessor :return_without_submission
  def default_platform(*); end
  def platform(*); yield; end
  def desc(*); end
  def lane(*, &block); @lane = block; end
  def sh(python, script, flag = nil)
    raise "Wrong validation path under fastlane cwd" unless File.file?(script)
    if File.basename(script) == "asc_ios104_review.py"
      raise "Wrong review interpreter" unless python == "test-python" && flag.nil?
      @review_called = true
      raise UploadBoundary if @options && return_without_submission
    elsif flag != "--screenshots" && !script.end_with?("asc_setup.py")
      raise "Unexpected lane command"
    end
  end
  def deliver(**options)
    @options = options
    raise UploadBoundary unless return_without_submission
  end
  def sleep(_seconds); end
  def run
    @review_called = false
    @options = nil
    @lane.call
  end
end
ReviewRecord = Struct.new(:contact_first_name, :contact_last_name, :contact_phone, :contact_email,
                         :demo_account_name, :demo_account_password, :demo_account_required, :updates) do
  def update(attributes:); self.updates = attributes; end
end
Version = Struct.new(:id, :version_string, :app_version_state, :app_store_state, :selected, :review) do
  def select_build(build_id:); self.selected = build_id; end
  def fetch_app_store_review_detail; review; end
end
AppRecord = Struct.new(:id, :version, :editable) do
  def get_app_store_versions(**); [version]; end
  # Match fastlane 2.241.2: READY_FOR_REVIEW is not an editable version.
  def get_edit_app_store_version(**)
    editable && editable.app_version_state == "READY_FOR_REVIEW" ? nil : editable
  end
end
BuildRecord = Struct.new(:id, :expired)
ENV.update("ASC_BUILD_NUMBER" => "17", "SUBMIT_FOR_REVIEW" => "false", "ASC_REVIEW_INFO_READY" => "false",
  "ASC_SETUP_PYTHON" => "test-python")
root = File.expand_path("..", __dir__)
Dir.chdir(File.join(root, "fastlane")) do
  v = Version.new("v1", "1.0.0", "PREPARE_FOR_SUBMISSION")
  Spaceship::ConnectAPI.app = AppRecord.new("6830358918", v, v)
  Spaceship::ConnectAPI.builds = [BuildRecord.new("b17", false)]
  h = LaneHarness.new
  h.instance_eval(File.read("Fastfile"), File.expand_path("Fastfile"), 1)
  begin; h.run; rescue UploadBoundary; end
  raise "Build wasn't explicitly selected" unless v.selected == "b17"
  o = h.options
  raise "Unsafe default upload flags" unless o[:skip_binary_upload] && !o[:submit_for_review] && !o[:automatic_release] && !o[:reject_if_possible]
  raise "Wrong metadata path" unless File.file?(File.join(o[:metadata_path], "ja/name.txt"))
  raise "Unexpected review secrets" if o.key?(:app_review_information)
  v.selected = nil
  Spaceship::ConnectAPI.app.editable = Version.new("other", "1.1.0", "PREPARE_FOR_SUBMISSION")
  begin
    h.run
    raise "Version mismatch should fail"
  rescue RuntimeError => error
    raise unless error.message == "deliver would target another version"
  end
  raise "Mutated build before mismatch rejection" if v.selected
  Spaceship::ConnectAPI.app.editable = v
  ENV.update("SUBMIT_FOR_REVIEW" => "false", "ASC_REVIEW_INFO_READY" => "true",
    "ASC_PREREQUISITES_CONFIRMED" => "true", "ASC_COPYRIGHT" => "2026 Test",
    "CM_TAG" => "asc-kakomon-v1.0.0-b17-rtest", "CM_TRIGGER_SOURCE" => "webhook",
    "ASC_REVIEW_SOURCE" => "environment")
  AscConfig::REVIEW_ENV.each_value { |key| ENV[key] = "test" }
  ENV["ASC_REVIEW_CODE"] = "A" * 43
  h.return_without_submission = false
  begin; h.run; rescue UploadBoundary; end
  raise "Environment review route changed" unless h.options[:app_review_information][:demo_password] == "A" * 43
  # The normal ASC3 route needs no review secrets in Codemagic. Stop before
  # mutations if any ASC field is missing, then verify a notes-only PATCH.
  ENV["ASC_REVIEW_SOURCE"] = "existing"
  AscConfig::REVIEW_ENV.each_value { |key| ENV.delete(key) }
  v.review = ReviewRecord.new("First", "Last", "+81000000000", "test@example.invalid", "App Review", "A" * 43, true)
  %i[contact_first_name contact_last_name contact_phone contact_email demo_account_name demo_account_password demo_account_required].each do |field|
    saved = v.review.public_send(field)
    v.review.public_send("#{field}=", nil)
    v.selected = nil
    begin
      h.run
      raise "Missing stored review field should fail"
    rescue RuntimeError => error
      raise unless error.message.start_with?("Complete existing ASC review contact")
    end
    raise "Selected build before review rejection" if v.selected
    raise "Patched incomplete review" if v.review.updates
    v.review.public_send("#{field}=", saved)
  end
  begin; h.run; rescue UploadBoundary; end
  raise "Stored credentials leaked into deliver arguments" if h.options.key?(:app_review_information)
  raise "Notes PATCH changed owner fields" unless v.review.updates.keys == [:notes]
  raise "Wrong notes" unless v.review.updates[:notes] == File.read(File.join(root, "asc/review-notes.ja.txt"), encoding: "UTF-8")
  h.return_without_submission = true
  ENV.update("SUBMIT_FOR_REVIEW" => "true", "CM_TAG" => "asc-kakomon-submit-v1.0.0-b17-rtest", "ASC_SETUP_PYTHON" => "test-python")
  v.app_version_state = "READY_FOR_REVIEW"
  v.selected = nil
  v.review.updates = nil
  begin
    h.run
    raise "A precheck block should not report submission success"
  rescue RuntimeError => error
    raise unless error.message.start_with?("Review was requested but ASC did not confirm submission")
  end
  raise "Staged submission changed build/notes" if v.selected || v.review.updates
  raise "Wrong token adapter" unless Spaceship::ConnectAPI.token.is_a?(AscCodemagicToken)
  raise "Private key reached Spaceship" if Spaceship::ConnectAPI.token.key_raw
  ENV.update("CM_TAG" => "asc-kakomon-ios106-submit-v1.0.6-b26-rtest", "ASC_REVIEW_INFO_READY" => "false")
  h.run
  raise "App-only submission reached the upload lane" unless h.review_called && !h.options && !v.selected

  ENV.update("CM_TAG" => "asc-kakomon-v1.0.6-b26-rtest", "SUBMIT_FOR_REVIEW" => "false")
  v.version_string = "1.0.6"
  v.app_version_state = "PREPARE_FOR_SUBMISSION"
  def v.update(attributes:)
    raise "Expected automatic release" unless attributes == { releaseType: "AFTER_APPROVAL" }
  end
  app = Spaceship::ConnectAPI.app
  def app.fetch_edit_app_info; self; end
  def app.fetch_age_rating_declaration; Struct.new(:advertising).new(true); end
  Spaceship::ConnectAPI.builds = [BuildRecord.new("b26", false)]
  begin; h.run; rescue UploadBoundary; end
  raise "Missing listing readback" unless h.review_called && v.selected == "b26"
  raise "Wrong update flags" unless h.options[:automatic_release] && !h.options[:submit_for_review] && !h.options[:precheck_include_in_app_purchases]
  raise "Unexpected contact override" unless v.review.updates.keys == [:notes] && !h.options.key?(:app_review_information)
end
puts "ASC Fastfile directory, build-selection and upload-boundary checks PASS"
