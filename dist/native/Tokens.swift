// Generated from tokens/tokens.ts. Do not edit.
import SwiftUI
import UIKit

enum DS {
  enum Colors {
    static let background = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0362, green: 0.0393, blue: 0.048, alpha: 1) : UIColor(red: 0.9876, green: 0.9908, blue: 0.9993, alpha: 1) })
    static let foreground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9489, green: 0.954, blue: 0.9681, alpha: 1) : UIColor(red: 0.0959, green: 0.0994, blue: 0.109, alpha: 1) })
    static let card = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0636, green: 0.0669, blue: 0.0761, alpha: 1) : UIColor(red: 1, green: 1, blue: 1, alpha: 1) })
    static let cardForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9489, green: 0.954, blue: 0.9681, alpha: 1) : UIColor(red: 0.0959, green: 0.0994, blue: 0.109, alpha: 1) })
    static let popover = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0914, green: 0.0949, blue: 0.1045, alpha: 1) : UIColor(red: 1, green: 1, blue: 1, alpha: 1) })
    static let popoverForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9489, green: 0.954, blue: 0.9681, alpha: 1) : UIColor(red: 0.0959, green: 0.0994, blue: 0.109, alpha: 1) })
    static let primary = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.342, green: 0.3985, blue: 0.8265, alpha: 1) : UIColor(red: 0.2968, green: 0.3389, blue: 0.8293, alpha: 1) })
    static let primaryForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) : UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) })
    static let secondary = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0914, green: 0.0949, blue: 0.1045, alpha: 1) : UIColor(red: 0.9463, green: 0.9514, blue: 0.9655, alpha: 1) })
    static let secondaryForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9489, green: 0.954, blue: 0.9681, alpha: 1) : UIColor(red: 0.0959, green: 0.0994, blue: 0.109, alpha: 1) })
    static let muted = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0914, green: 0.0949, blue: 0.1045, alpha: 1) : UIColor(red: 0.9463, green: 0.9514, blue: 0.9655, alpha: 1) })
    static let mutedForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.6533, green: 0.6629, blue: 0.6892, alpha: 1) : UIColor(red: 0.3688, green: 0.3774, blue: 0.4011, alpha: 1) })
    static let faint = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.447, green: 0.4559, blue: 0.4805, alpha: 1) : UIColor(red: 0.4929, green: 0.502, blue: 0.527, alpha: 1) })
    static let accent = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1213, green: 0.1249, blue: 0.1349, alpha: 1) : UIColor(red: 0.9241, green: 0.9293, blue: 0.9433, alpha: 1) })
    static let accentForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9489, green: 0.954, blue: 0.9681, alpha: 1) : UIColor(red: 0.0959, green: 0.0994, blue: 0.109, alpha: 1) })
    static let destructive = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.8471, green: 0.3589, blue: 0.3389, alpha: 1) : UIColor(red: 0.7451, green: 0.1339, blue: 0.1637, alpha: 1) })
    static let success = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.356, green: 0.7588, blue: 0.5178, alpha: 1) : UIColor(red: 0.0016, green: 0.4536, blue: 0.2526, alpha: 1) })
    static let warning = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.8252, green: 0.622, blue: 0.3237, alpha: 1) : UIColor(red: 0.5095, green: 0.3387, blue: 0.0038, alpha: 1) })
    static let border = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1802, green: 0.1841, blue: 0.1946, alpha: 1) : UIColor(red: 0.8724, green: 0.8775, blue: 0.8914, alpha: 1) })
    static let input = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.2301, green: 0.234, blue: 0.245, alpha: 1) : UIColor(red: 0.8289, green: 0.834, blue: 0.8477, alpha: 1) })
    static let ring = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.342, green: 0.3985, blue: 0.8265, alpha: 1) : UIColor(red: 0.2968, green: 0.3389, blue: 0.8293, alpha: 1) })
    static let chart1 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.342, green: 0.3985, blue: 0.8265, alpha: 1) : UIColor(red: 0.2968, green: 0.3389, blue: 0.8293, alpha: 1) })
    static let chart2 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0, green: 0.6892, blue: 0.635, alpha: 1) : UIColor(red: 0, green: 0.6892, blue: 0.635, alpha: 1) })
    static let chart3 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.8957, green: 0.638, blue: 0.2232, alpha: 1) : UIColor(red: 0.8957, green: 0.638, blue: 0.2232, alpha: 1) })
    static let chart4 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.7769, green: 0.362, blue: 0.7495, alpha: 1) : UIColor(red: 0.7769, green: 0.362, blue: 0.7495, alpha: 1) })
    static let chart5 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.3302, green: 0.6593, blue: 0.3505, alpha: 1) : UIColor(red: 0.3302, green: 0.6593, blue: 0.3505, alpha: 1) })
    static let sidebar = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0636, green: 0.0669, blue: 0.0761, alpha: 1) : UIColor(red: 0.9711, green: 0.9763, blue: 0.9905, alpha: 1) })
    static let sidebarForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9489, green: 0.954, blue: 0.9681, alpha: 1) : UIColor(red: 0.0959, green: 0.0994, blue: 0.109, alpha: 1) })
    static let sidebarPrimary = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.342, green: 0.3985, blue: 0.8265, alpha: 1) : UIColor(red: 0.2968, green: 0.3389, blue: 0.8293, alpha: 1) })
    static let sidebarPrimaryForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) : UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) })
    static let sidebarAccent = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1213, green: 0.1249, blue: 0.1349, alpha: 1) : UIColor(red: 0.9241, green: 0.9293, blue: 0.9433, alpha: 1) })
    static let sidebarAccentForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9489, green: 0.954, blue: 0.9681, alpha: 1) : UIColor(red: 0.0959, green: 0.0994, blue: 0.109, alpha: 1) })
    static let sidebarBorder = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1802, green: 0.1841, blue: 0.1946, alpha: 1) : UIColor(red: 0.8724, green: 0.8775, blue: 0.8914, alpha: 1) })
    static let sidebarRing = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.342, green: 0.3985, blue: 0.8265, alpha: 1) : UIColor(red: 0.2968, green: 0.3389, blue: 0.8293, alpha: 1) })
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

  /// Native apps are always touch, so they use the touch control heights.
  enum Control {
    static let sm = CGFloat(36)
    static let md = CGFloat(44)
    static let lg = CGFloat(48)
    static let row = CGFloat(44)
    static let minTarget = CGFloat(44)
  }

  enum Radius {
    static let sm = CGFloat(4)
    static let md = CGFloat(6)
    static let lg = CGFloat(8)
    static let xl = CGFloat(10)
    static let x2xl = CGFloat(14)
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
