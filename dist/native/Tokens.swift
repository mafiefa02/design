// Generated from tokens/tokens.ts. Do not edit.
import SwiftUI
import UIKit

enum DS {
  enum Colors {
    static let background = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0369, green: 0.0393, blue: 0.0463, alpha: 1) : UIColor(red: 0.9884, green: 0.9895, blue: 0.9923, alpha: 1) })
    static let foreground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.952, green: 0.954, blue: 0.9597, alpha: 1) : UIColor(red: 0.0938, green: 0.0993, blue: 0.1147, alpha: 1) })
    static let card = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0653, green: 0.0686, blue: 0.0778, alpha: 1) : UIColor(red: 1, green: 1, blue: 1, alpha: 1) })
    static let cardForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.952, green: 0.954, blue: 0.9597, alpha: 1) : UIColor(red: 0.0938, green: 0.0993, blue: 0.1147, alpha: 1) })
    static let popover = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0819, green: 0.086, blue: 0.0974, alpha: 1) : UIColor(red: 1, green: 1, blue: 1, alpha: 1) })
    static let popoverForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.952, green: 0.954, blue: 0.9597, alpha: 1) : UIColor(red: 0.0938, green: 0.0993, blue: 0.1147, alpha: 1) })
    static let primary = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.336, green: 0.3898, blue: 0.8548, alpha: 1) : UIColor(red: 0.2968, green: 0.3389, blue: 0.8293, alpha: 1) })
    static let primaryForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) : UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) })
    static let secondary = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1133, green: 0.1175, blue: 0.1294, alpha: 1) : UIColor(red: 0.947, green: 0.9501, blue: 0.9586, alpha: 1) })
    static let secondaryForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.952, green: 0.954, blue: 0.9597, alpha: 1) : UIColor(red: 0.0938, green: 0.0993, blue: 0.1147, alpha: 1) })
    static let muted = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1133, green: 0.1175, blue: 0.1294, alpha: 1) : UIColor(red: 0.947, green: 0.9501, blue: 0.9586, alpha: 1) })
    static let mutedForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.623, green: 0.6325, blue: 0.6585, alpha: 1) : UIColor(red: 0.367, green: 0.3773, blue: 0.4058, alpha: 1) })
    static let faint = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.447, green: 0.4559, blue: 0.4805, alpha: 1) : UIColor(red: 0.5161, green: 0.5253, blue: 0.5505, alpha: 1) })
    static let accent = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1263, green: 0.1314, blue: 0.1454, alpha: 1) : UIColor(red: 0.9369, green: 0.941, blue: 0.9522, alpha: 1) })
    static let accentForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.952, green: 0.954, blue: 0.9597, alpha: 1) : UIColor(red: 0.0938, green: 0.0993, blue: 0.1147, alpha: 1) })
    static let destructive = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9417, green: 0.3387, blue: 0.3263, alpha: 1) : UIColor(red: 0.8307, green: 0.1301, blue: 0.1748, alpha: 1) })
    static let success = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.3057, green: 0.7448, blue: 0.4903, alpha: 1) : UIColor(red: 0, green: 0.5469, blue: 0.3064, alpha: 1) })
    static let warning = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9486, green: 0.6881, blue: 0.2829, alpha: 1) : UIColor(red: 0.7707, green: 0.472, blue: 0, alpha: 1) })
    static let border = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 1, green: 1, blue: 1, alpha: 0.08) : UIColor(red: 0.885, green: 0.8891, blue: 0.9002, alpha: 1) })
    static let input = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 1, green: 1, blue: 1, alpha: 0.12) : UIColor(red: 0.8455, green: 0.8506, blue: 0.8644, alpha: 1) })
    static let ring = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.4881, green: 0.5598, blue: 0.956, alpha: 1) : UIColor(red: 0.4152, green: 0.4814, blue: 0.898, alpha: 1) })
    static let chart1 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.4594, green: 0.5304, blue: 0.9519, alpha: 1) : UIColor(red: 0.3668, green: 0.427, blue: 0.8665, alpha: 1) })
    static let chart2 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1478, green: 0.7394, blue: 0.6838, alpha: 1) : UIColor(red: 0, green: 0.646, blue: 0.59, alpha: 1) })
    static let chart3 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9486, green: 0.6881, blue: 0.2829, alpha: 1) : UIColor(red: 0.8304, green: 0.5581, blue: 0, alpha: 1) })
    static let chart4 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.8449, green: 0.4496, blue: 0.8156, alpha: 1) : UIColor(red: 0.7351, green: 0.2963, blue: 0.7093, alpha: 1) })
    static let chart5 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.4047, green: 0.7345, blue: 0.4214, alpha: 1) : UIColor(red: 0.2527, green: 0.6151, blue: 0.2834, alpha: 1) })
    static let sidebar = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0526, green: 0.0559, blue: 0.0649, alpha: 1) : UIColor(red: 0.969, green: 0.9711, blue: 0.9767, alpha: 1) })
    static let sidebarForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.952, green: 0.954, blue: 0.9597, alpha: 1) : UIColor(red: 0.0938, green: 0.0993, blue: 0.1147, alpha: 1) })
    static let sidebarPrimary = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.336, green: 0.3898, blue: 0.8548, alpha: 1) : UIColor(red: 0.2968, green: 0.3389, blue: 0.8293, alpha: 1) })
    static let sidebarPrimaryForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) : UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) })
    static let sidebarAccent = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1133, green: 0.1175, blue: 0.1294, alpha: 1) : UIColor(red: 0.9239, green: 0.928, blue: 0.9392, alpha: 1) })
    static let sidebarAccentForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.952, green: 0.954, blue: 0.9597, alpha: 1) : UIColor(red: 0.0938, green: 0.0993, blue: 0.1147, alpha: 1) })
    static let sidebarBorder = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 1, green: 1, blue: 1, alpha: 0.06) : UIColor(red: 0.885, green: 0.8891, blue: 0.9002, alpha: 1) })
    static let sidebarRing = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.4881, green: 0.5598, blue: 0.956, alpha: 1) : UIColor(red: 0.4152, green: 0.4814, blue: 0.898, alpha: 1) })
  }

  enum Text {
    static let x2xs = (size: CGFloat(11), lineHeight: CGFloat(16), tracking: CGFloat(0.11))
    static let xs = (size: CGFloat(12), lineHeight: CGFloat(16), tracking: CGFloat(0))
    static let sm = (size: CGFloat(13), lineHeight: CGFloat(20), tracking: CGFloat(0))
    static let base = (size: CGFloat(14), lineHeight: CGFloat(22), tracking: CGFloat(-0.042))
    static let lg = (size: CGFloat(16), lineHeight: CGFloat(24), tracking: CGFloat(-0.096))
    static let xl = (size: CGFloat(20), lineHeight: CGFloat(28), tracking: CGFloat(-0.24))
    static let x2xl = (size: CGFloat(24), lineHeight: CGFloat(32), tracking: CGFloat(-0.384))
    static let x3xl = (size: CGFloat(32), lineHeight: CGFloat(40), tracking: CGFloat(-0.64))
    static let x4xl = (size: CGFloat(48), lineHeight: CGFloat(52), tracking: CGFloat(-1.152))
    static let x5xl = (size: CGFloat(64), lineHeight: CGFloat(68), tracking: CGFloat(-1.792))
  }

  enum Space {
    static let s0 = CGFloat(0)
    static let s1 = CGFloat(4)
    static let s2 = CGFloat(8)
    static let s3 = CGFloat(12)
    static let s4 = CGFloat(16)
    static let s5 = CGFloat(20)
    static let s6 = CGFloat(24)
    static let s8 = CGFloat(32)
    static let s10 = CGFloat(40)
    static let s12 = CGFloat(48)
    static let s16 = CGFloat(64)
    static let s20 = CGFloat(80)
    static let s24 = CGFloat(96)
  }

  enum Radius {
    static let xs = CGFloat(4)
    static let sm = CGFloat(6)
    static let md = CGFloat(8)
    static let lg = CGFloat(10)
    static let xl = CGFloat(14)
    static let full = CGFloat(9999)
  }

  enum Motion {
    static let press = 0.12
    static let exit = 0.12
    static let fast = 0.16
    static let base = 0.2
    static let slow = 0.3
    static func out(_ duration: Double = base) -> Animation { .timingCurve(0.23, 1, 0.32, 1, duration: duration) }
    static func inOut(_ duration: Double = base) -> Animation { .timingCurve(0.77, 0, 0.175, 1, duration: duration) }
    static func drawer(_ duration: Double = base) -> Animation { .timingCurve(0.32, 0.72, 0, 1, duration: duration) }
    static let snappy = Animation.spring(duration: 0.3, bounce: 0)
    static let smooth = Animation.spring(duration: 0.45, bounce: 0)
    static let playful = Animation.spring(duration: 0.5, bounce: 0.2)
    static let pressScale = CGFloat(0.97)
    static let enterScale = CGFloat(0.96)
  }
}
