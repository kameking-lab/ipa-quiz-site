import AppKit
import AVFoundation

@main
struct CaptureFrames {
    static func main() async throws {
        guard CommandLine.arguments.count == 3, let launchTime = Double(CommandLine.arguments[2]) else {
            print("Usage: ios104-capture-frames <output directory> <recording launch time>")
            exit(2)
        }
        let output = URL(fileURLWithPath: CommandLine.arguments[1], isDirectory: true)
        let asset = AVURLAsset(url: output.appendingPathComponent("journey.mp4"))
        let creationDate = try await asset.load(.creationDate)
        let recordedAt = try await creationDate?.load(.dateValue)?.timeIntervalSince1970
        let startedAt = recordedAt ?? launchTime
        print("Recording epoch: \(startedAt)")
        let timeline = try String(contentsOf: output.appendingPathComponent("stage-frames.tsv"), encoding: .utf8)
        let screenshots = output.appendingPathComponent("screenshots", isDirectory: true)
        try FileManager.default.createDirectory(at: screenshots, withIntermediateDirectories: true)

        let generator = AVAssetImageGenerator(asset: asset)
        generator.appliesPreferredTrackTransform = true
        generator.requestedTimeToleranceBefore = CMTime(seconds: 0.25, preferredTimescale: 600)
        generator.requestedTimeToleranceAfter = CMTime(seconds: 0.25, preferredTimescale: 600)
        var failed = false
        for line in timeline.split(separator: "\n") {
            let parts = line.split(separator: "\t")
            guard parts.count == 2, let timestamp = Double(parts[1]) else {
                print("Invalid stage timestamp: \(line)")
                failed = true
                continue
            }
            let name = String(parts[0])
            let time = CMTime(seconds: timestamp - startedAt + 0.75, preferredTimescale: 600)
            do {
                let (image, actualTime) = try await generator.image(at: time)
                guard let png = NSBitmapImageRep(cgImage: image).representation(using: .png, properties: [:]) else {
                    print("\(name): could not encode PNG")
                    failed = true
                    continue
                }
                try png.write(to: screenshots.appendingPathComponent("\(name).png"))
                print("\(name): \(actualTime.seconds)s")
            } catch {
                print("\(name): \(error)")
                failed = true
            }
        }
        if failed { exit(1) }
    }
}
