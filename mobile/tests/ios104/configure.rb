require 'fileutils'
require 'xcodeproj'

project_path = 'ios/App/App.xcodeproj'
project = Xcodeproj::Project.open(project_path)
app = project.targets.find { |target| target.name == 'App' } or abort 'Missing App target'
abort 'Regenerate the project before adding the simulator target' if project.targets.any? { |target| target.name == 'Ios104Journey' }
group = project.main_group.find_subpath('App', false) or abort 'Missing App group'
app_dir = 'ios/App/App'

# Keep the bundled splash during fixture startup while omitting the app entry
# script, which would navigate from the local shell to the production site.
splash_script = '<script type="module" src="/src/main.tsx"></script>'
splash = File.binread('index.html')
abort 'Missing bundled splash entry point' unless splash.include?(splash_script)
public_dir = "#{app_dir}/public"
File.binwrite("#{public_dir}/index.html", splash.sub(splash_script, ''))
FileUtils.mkdir_p("#{public_dir}/src/assets")
FileUtils.cp('src/assets/launch-chihuahua.webp', "#{public_dir}/src/assets/launch-chihuahua.webp")

# The distribution preparation rejects Google's sample publisher. Add the SDK
# and its sample App ID only to this generated QA project.
system('node', '--input-type=module', '--eval', <<~JS, exception: true)
  import { readFileSync, writeFileSync } from 'node:fs';
  import { configureAdsPods } from './scripts/configure-ads-pods.mjs';
  const podfile = 'ios/App/Podfile';
  writeFileSync(podfile, configureAdsPods(readFileSync(podfile, 'utf8'), true));
JS
debug = app.build_configurations.find { |configuration| configuration.name == 'Debug' } or abort 'Missing App Debug configuration'
plist_path = debug.build_settings.fetch('INFOPLIST_FILE')
plist = Xcodeproj::Plist.read_from_path(File.join('ios/App', plist_path))
plist['GADApplicationIdentifier'] = 'ca-app-pub-3940256099942544~1458002511'
debug.build_settings['INFOPLIST_FILE'] = 'App/Ios104Info.plist'
Xcodeproj::Plist.write_to_path(plist, "#{app_dir}/Ios104Info.plist")

source = File.join(__dir__, 'Ios104Simulation.swift')
FileUtils.cp(source, app_dir)
app.source_build_phase.add_file_reference(group.new_file(File.basename(source)), true)
%w[ios104-sample.wav ios104-full.wav].each do |name|
  FileUtils.cp("build/ios104-fixture/#{name}", app_dir)
  app.resources_build_phase.add_file_reference(group.new_file(name), true)
end
FileUtils.mkdir_p("#{app_dir}/public/ios104")
FileUtils.cp_r(Dir['build/ios104-fixture/*'], "#{app_dir}/public/ios104")

# Keep the same boot splash visible during the fixture's own bundle load.
fixture_index = "#{public_dir}/ios104/index.html"
fixture_html = File.binread(fixture_index)
fixture_root = '<div id="root"></div>'
abort 'Missing simulator fixture root' unless fixture_html.include?(fixture_root)
splash_style = splash[%r{<style>.*?</style>}m] or abort 'Missing bundled splash styles'
splash_root = splash[%r{<div id="root">.*?(?=<script type="module")}m] or abort 'Missing bundled splash content'
splash_root = splash_root.sub('./src/assets/launch-chihuahua.webp', '../src/assets/launch-chihuahua.webp')
File.binwrite(fixture_index, fixture_html.sub('</head>', "#{splash_style}\n</head>").sub(fixture_root, splash_root))

tests = project.new_target(:ui_test_bundle, 'Ios104Journey', :ios, '17.0')
tests.add_dependency(app)
tests.build_configurations.each do |configuration|
  settings = configuration.build_settings
  settings['PRODUCT_NAME'] = '$(TARGET_NAME)'
  settings['PRODUCT_BUNDLE_IDENTIFIER'] = 'jp.kakomon-ai.app.ios104journey'
  settings['GENERATE_INFOPLIST_FILE'] = 'YES'
  settings['SWIFT_VERSION'] = '5.0'
  settings['SWIFT_OBJC_BRIDGING_HEADER'] = 'App/Ios104Journey-Bridging-Header.h'
  settings['TEST_TARGET_NAME'] = app.name
  settings['TARGETED_DEVICE_FAMILY'] = '1'
end
%w[Ios104Journey.swift Ios104Journey-Bridging-Header.h Ios104.storekit].each do |name|
  FileUtils.cp(File.join(__dir__, name), app_dir)
end
tests.source_build_phase.add_file_reference(group.new_file('Ios104Journey.swift'), true)
tests.resources_build_phase.add_file_reference(group.new_file('Ios104.storekit'), true)
project.save

scheme = Xcodeproj::XCScheme.new
scheme.configure_with_targets(app, tests, launch_target: true)
scheme.launch_action.xml_element.add_element('StoreKitConfigurationFileReference',
  { 'identifier' => '../../App/Ios104.storekit' })
scheme.save_as(project_path, 'Ios104Journey', true)
system('pod', 'install', '--project-directory=ios/App', exception: true)
