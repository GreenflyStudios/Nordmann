import AppKit
import CoreImage
let text = CommandLine.arguments[1]
let filter = CIFilter(name: "CIQRCodeGenerator")!
filter.setValue(text.data(using: .utf8), forKey: "inputMessage")
filter.setValue("M", forKey: "inputCorrectionLevel")
let ci = filter.outputImage!.transformed(by: CGAffineTransform(scaleX: 10, y: 10))
let rep = NSBitmapImageRep(ciImage: ci)
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: CommandLine.arguments[2]))
