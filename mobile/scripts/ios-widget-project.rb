module IosWidgetProject
  NAME = 'KakomonStudyWidget'.freeze
  BUNDLE_ID = 'jp.kakomon-ai.app.study-widget'.freeze
  APP_GROUP = 'group.jp.kakomon-ai.app'.freeze
  ENTITLEMENTS = 'App/StudyWidget.entitlements'.freeze
  INFO = 'App/StudyWidgetInfo.plist'.freeze
  EMBED_PHASE = 'Embed Study Widget'.freeze

  def self.configure(project, app, group, version, build_number)
    widget = project.targets.find { |item| item.name == NAME } || project.new_target(:app_extension, NAME, :ios, '15.0')
    app.add_dependency(widget) unless app.dependencies.any? { |dependency| dependency.target == widget }
    embed = app.copy_files_build_phases.find { |phase| phase.name == EMBED_PHASE } || app.new_copy_files_build_phase(EMBED_PHASE)
    embed.dst_subfolder_spec = '13' # PlugIns
    embed.add_file_reference(widget.product_reference, true).settings = { 'ATTRIBUTES' => ['RemoveHeadersOnCopy'] }
    { app => %w[StudyWidgetData.swift StudyWidgetPlugin.swift], widget => %w[StudyWidgetData.swift KakomonStudyWidget.swift] }.each do |target, files|
      files.each do |file|
        ref = group.files.find { |item| item.path == file } || group.new_file(file)
        target.source_build_phase.add_file_reference(ref, true)
      end
      project.root_object.attributes['TargetAttributes'][target.uuid] ||= {}
      capabilities = project.root_object.attributes['TargetAttributes'][target.uuid]['SystemCapabilities'] ||= {}
      capabilities['com.apple.ApplicationGroups.iOS'] = { 'enabled' => 1 }
      target.build_configurations.each { |config| config.build_settings['CODE_SIGN_ENTITLEMENTS'] = ENTITLEMENTS }
    end
    widget.build_configurations.each do |config|
      config.build_settings.merge!(
        'PRODUCT_BUNDLE_IDENTIFIER' => BUNDLE_ID, 'MARKETING_VERSION' => version, 'CURRENT_PROJECT_VERSION' => build_number,
        'IPHONEOS_DEPLOYMENT_TARGET' => '15.0', 'TARGETED_DEVICE_FAMILY' => '1', 'SWIFT_VERSION' => '5.0',
        'APPLICATION_EXTENSION_API_ONLY' => 'YES', 'SKIP_INSTALL' => 'YES',
        'GENERATE_INFOPLIST_FILE' => 'NO', 'INFOPLIST_FILE' => INFO,
        'LD_RUNPATH_SEARCH_PATHS' => ['$(inherited)', '@executable_path/Frameworks', '@executable_path/../../Frameworks']
      )
    end
    Xcodeproj::Plist.write_to_path({ 'com.apple.security.application-groups' => [APP_GROUP] }, "ios/App/#{ENTITLEMENTS}")
    Xcodeproj::Plist.write_to_path({
      'CFBundleIdentifier' => '$(PRODUCT_BUNDLE_IDENTIFIER)', 'CFBundleExecutable' => '$(EXECUTABLE_NAME)',
      'CFBundleName' => '$(PRODUCT_NAME)', 'CFBundleDisplayName' => '過去問AI', 'CFBundleDevelopmentRegion' => 'ja',
      'CFBundlePackageType' => 'XPC!', 'CFBundleShortVersionString' => '$(MARKETING_VERSION)',
      'CFBundleVersion' => '$(CURRENT_PROJECT_VERSION)',
      'NSExtension' => { 'NSExtensionPointIdentifier' => 'com.apple.widgetkit-extension' }
    }, "ios/App/#{INFO}")
  end

  def self.verify(project, app, version)
    widget = project.targets.find { |target| target.name == NAME }
    raise 'WidgetKit target missing' unless widget&.product_type == 'com.apple.product-type.app-extension'
    embed = app.copy_files_build_phases.find { |phase| phase.name == EMBED_PHASE }
    raise 'WidgetKit embedding missing' unless embed&.dst_subfolder_spec == '13' &&
      embed.files_references == [widget.product_reference] && app.dependencies.any? { |dependency| dependency.target == widget }
    groups = Xcodeproj::Plist.read_from_path("ios/App/#{ENTITLEMENTS}")
    raise 'Study Widget App Group mismatch' unless groups['com.apple.security.application-groups'] == [APP_GROUP]
    [app, widget].each do |target|
      raise 'Study Widget entitlements missing' unless target.build_configurations.all? { |config| config.build_settings['CODE_SIGN_ENTITLEMENTS'] == ENTITLEMENTS }
    end
    widget.build_configurations.each do |config|
      settings = config.build_settings
      raise 'WidgetKit identity mismatch' unless settings['PRODUCT_BUNDLE_IDENTIFIER'] == BUNDLE_ID && settings['MARKETING_VERSION'] == version
      build_number = app.build_configurations.find { |other| other.name == config.name }&.build_settings&.fetch('CURRENT_PROJECT_VERSION')
      raise 'WidgetKit build number mismatch' unless settings['CURRENT_PROJECT_VERSION'] == build_number
    end
    info = Xcodeproj::Plist.read_from_path("ios/App/#{INFO}")
    raise 'WidgetKit extension info mismatch' unless info.dig('NSExtension', 'NSExtensionPointIdentifier') == 'com.apple.widgetkit-extension'
    widget
  end
end
