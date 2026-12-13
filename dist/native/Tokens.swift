// Generated from tokens/tokens.ts. Do not edit.
import SwiftUI
import UIKit

enum DS {
  enum Colors {
    static let background = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0343, green: 0.0401, blue: 0.0478, alpha: 1) : UIColor(red: 0.9858, green: 0.9915, blue: 0.9991, alpha: 1) })
    static let foreground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9457, green: 0.9553, blue: 0.9678, alpha: 1) : UIColor(red: 0.0937, green: 0.1002, blue: 0.1088, alpha: 1) })
    static let card = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0615, green: 0.0677, blue: 0.0759, alpha: 1) : UIColor(red: 1, green: 1, blue: 1, alpha: 1) })
    static let cardForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9457, green: 0.9553, blue: 0.9678, alpha: 1) : UIColor(red: 0.0937, green: 0.1002, blue: 0.1088, alpha: 1) })
    static let popover = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0892, green: 0.0958, blue: 0.1043, alpha: 1) : UIColor(red: 1, green: 1, blue: 1, alpha: 1) })
    static let popoverForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9457, green: 0.9553, blue: 0.9678, alpha: 1) : UIColor(red: 0.0937, green: 0.1002, blue: 0.1088, alpha: 1) })
    static let primary = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
    static let primaryForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) : UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) })
    static let primaryHover = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.086, green: 0.386, blue: 0.7375, alpha: 1) : UIColor(red: 0.0028, green: 0.3435, blue: 0.6963, alpha: 1) })
    static let accentText = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.4376, green: 0.6719, blue: 0.9842, alpha: 1) : UIColor(red: 0.0938, green: 0.3708, blue: 0.7013, alpha: 1) })
    static let secondary = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0892, green: 0.0958, blue: 0.1043, alpha: 1) : UIColor(red: 0.9431, green: 0.9527, blue: 0.9652, alpha: 1) })
    static let secondaryForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9457, green: 0.9553, blue: 0.9678, alpha: 1) : UIColor(red: 0.0937, green: 0.1002, blue: 0.1088, alpha: 1) })
    static let muted = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0892, green: 0.0958, blue: 0.1043, alpha: 1) : UIColor(red: 0.9431, green: 0.9527, blue: 0.9652, alpha: 1) })
    static let mutedForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.6474, green: 0.6652, blue: 0.6885, alpha: 1) : UIColor(red: 0.3634, green: 0.3795, blue: 0.4005, alpha: 1) })
    static let faint = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.4415, green: 0.4581, blue: 0.4799, alpha: 1) : UIColor(red: 0.4873, green: 0.5042, blue: 0.5264, alpha: 1) })
    static let accent = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1191, green: 0.1258, blue: 0.1347, alpha: 1) : UIColor(red: 0.921, green: 0.9305, blue: 0.9429, alpha: 1) })
    static let accentForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9457, green: 0.9553, blue: 0.9678, alpha: 1) : UIColor(red: 0.0937, green: 0.1002, blue: 0.1088, alpha: 1) })
    static let destructive = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.8471, green: 0.3589, blue: 0.3389, alpha: 1) : UIColor(red: 0.7451, green: 0.1339, blue: 0.1637, alpha: 1) })
    static let success = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.356, green: 0.7588, blue: 0.5178, alpha: 1) : UIColor(red: 0.0016, green: 0.4536, blue: 0.2526, alpha: 1) })
    static let warning = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.8252, green: 0.622, blue: 0.3237, alpha: 1) : UIColor(red: 0.5095, green: 0.3387, blue: 0.0038, alpha: 1) })
    static let border = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1779, green: 0.185, blue: 0.1944, alpha: 1) : UIColor(red: 0.8693, green: 0.8787, blue: 0.8911, alpha: 1) })
    static let input = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.2276, green: 0.235, blue: 0.2447, alpha: 1) : UIColor(red: 0.8259, green: 0.8352, blue: 0.8474, alpha: 1) })
    static let ring = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
    static let chart1 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
    static let chart2 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0, green: 0.6892, blue: 0.635, alpha: 1) : UIColor(red: 0, green: 0.6892, blue: 0.635, alpha: 1) })
    static let chart3 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.8957, green: 0.638, blue: 0.2232, alpha: 1) : UIColor(red: 0.8957, green: 0.638, blue: 0.2232, alpha: 1) })
    static let chart4 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.7769, green: 0.362, blue: 0.7495, alpha: 1) : UIColor(red: 0.7769, green: 0.362, blue: 0.7495, alpha: 1) })
    static let chart5 = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.3302, green: 0.6593, blue: 0.3505, alpha: 1) : UIColor(red: 0.3302, green: 0.6593, blue: 0.3505, alpha: 1) })
    static let sidebar = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0615, green: 0.0677, blue: 0.0759, alpha: 1) : UIColor(red: 0.968, green: 0.9776, blue: 0.9901, alpha: 1) })
    static let sidebarForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9457, green: 0.9553, blue: 0.9678, alpha: 1) : UIColor(red: 0.0937, green: 0.1002, blue: 0.1088, alpha: 1) })
    static let sidebarPrimary = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
    static let sidebarPrimaryForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) : UIColor(red: 0.9868, green: 0.9868, blue: 0.9868, alpha: 1) })
    static let sidebarAccent = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1191, green: 0.1258, blue: 0.1347, alpha: 1) : UIColor(red: 0.921, green: 0.9305, blue: 0.9429, alpha: 1) })
    static let sidebarAccentForeground = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9457, green: 0.9553, blue: 0.9678, alpha: 1) : UIColor(red: 0.0937, green: 0.1002, blue: 0.1088, alpha: 1) })
    static let sidebarBorder = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1779, green: 0.185, blue: 0.1944, alpha: 1) : UIColor(red: 0.8693, green: 0.8787, blue: 0.8911, alpha: 1) })
    static let sidebarRing = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
  }

  enum Accent: String, CaseIterable {
    case ink
    case kopi
    case sambal
    case jett

    var label: String {
      switch self {
      case .ink: return "Ink"
      case .kopi: return "Kopi"
      case .sambal: return "Sambal"
      case .jett: return "Jett"
      }
    }

    var primary: Color {
      switch self {
      case .ink: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
      case .kopi: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.6819, green: 0.3477, blue: 0.0046, alpha: 1) : UIColor(red: 0.6252, green: 0.3155, blue: 0, alpha: 1) })
      case .sambal: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.7587, green: 0.2501, blue: 0.2232, alpha: 1) : UIColor(red: 0.7451, green: 0.1381, blue: 0.1378, alpha: 1) })
      case .jett: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0, green: 0.5108, blue: 0.5117, alpha: 1) : UIColor(red: 0, green: 0.4725, blue: 0.4734, alpha: 1) })
      }
    }

    var primaryHover: Color {
      switch self {
      case .ink: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.086, green: 0.386, blue: 0.7375, alpha: 1) : UIColor(red: 0.0028, green: 0.3435, blue: 0.6963, alpha: 1) })
      case .kopi: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.6003, green: 0.3025, blue: 0.0004, alpha: 1) : UIColor(red: 0.5436, green: 0.2722, blue: 0.003, alpha: 1) })
      case .sambal: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.6773, green: 0.2035, blue: 0.182, alpha: 1) : UIColor(red: 0.6618, green: 0.0813, blue: 0.0959, alpha: 1) })
      case .jett: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.0056, green: 0.447, blue: 0.4478, alpha: 1) : UIColor(red: 0.0031, green: 0.4096, blue: 0.4104, alpha: 1) })
      }
    }

    var accentText: Color {
      switch self {
      case .ink: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.4376, green: 0.6719, blue: 0.9842, alpha: 1) : UIColor(red: 0.0938, green: 0.3708, blue: 0.7013, alpha: 1) })
      case .kopi: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.911, green: 0.5689, blue: 0.3199, alpha: 1) : UIColor(red: 0.5757, green: 0.2896, blue: 0.0028, alpha: 1) })
      case .sambal: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.9449, green: 0.5274, blue: 0.4838, alpha: 1) : UIColor(red: 0.6452, green: 0.2009, blue: 0.1788, alpha: 1) })
      case .jett: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.016, green: 0.7575, blue: 0.7588, alpha: 1) : UIColor(red: 0, green: 0.4348, blue: 0.4357, alpha: 1) })
      }
    }

    var ring: Color {
      switch self {
      case .ink: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
      case .kopi: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.6819, green: 0.3477, blue: 0.0046, alpha: 1) : UIColor(red: 0.6252, green: 0.3155, blue: 0, alpha: 1) })
      case .sambal: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.7587, green: 0.2501, blue: 0.2232, alpha: 1) : UIColor(red: 0.7451, green: 0.1381, blue: 0.1378, alpha: 1) })
      case .jett: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0, green: 0.5108, blue: 0.5117, alpha: 1) : UIColor(red: 0, green: 0.4725, blue: 0.4734, alpha: 1) })
      }
    }

    var chart1: Color {
      switch self {
      case .ink: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
      case .kopi: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.6819, green: 0.3477, blue: 0.0046, alpha: 1) : UIColor(red: 0.6252, green: 0.3155, blue: 0, alpha: 1) })
      case .sambal: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.7587, green: 0.2501, blue: 0.2232, alpha: 1) : UIColor(red: 0.7451, green: 0.1381, blue: 0.1378, alpha: 1) })
      case .jett: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0, green: 0.5108, blue: 0.5117, alpha: 1) : UIColor(red: 0, green: 0.4725, blue: 0.4734, alpha: 1) })
      }
    }

    var sidebarPrimary: Color {
      switch self {
      case .ink: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
      case .kopi: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.6819, green: 0.3477, blue: 0.0046, alpha: 1) : UIColor(red: 0.6252, green: 0.3155, blue: 0, alpha: 1) })
      case .sambal: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.7587, green: 0.2501, blue: 0.2232, alpha: 1) : UIColor(red: 0.7451, green: 0.1381, blue: 0.1378, alpha: 1) })
      case .jett: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0, green: 0.5108, blue: 0.5117, alpha: 1) : UIColor(red: 0, green: 0.4725, blue: 0.4734, alpha: 1) })
      }
    }

    var sidebarRing: Color {
      switch self {
      case .ink: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.1296, green: 0.4434, blue: 0.8225, alpha: 1) : UIColor(red: 0, green: 0.3968, blue: 0.7995, alpha: 1) })
      case .kopi: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.6819, green: 0.3477, blue: 0.0046, alpha: 1) : UIColor(red: 0.6252, green: 0.3155, blue: 0, alpha: 1) })
      case .sambal: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0.7587, green: 0.2501, blue: 0.2232, alpha: 1) : UIColor(red: 0.7451, green: 0.1381, blue: 0.1378, alpha: 1) })
      case .jett: return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: 0, green: 0.5108, blue: 0.5117, alpha: 1) : UIColor(red: 0, green: 0.4725, blue: 0.4734, alpha: 1) })
      }
    }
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

  /// Native apps are always touch, so they use the touch sizes. Controls under minTarget need .dsHitTarget().
  enum Control {
    static let sm = CGFloat(32)
    static let md = CGFloat(40)
    static let lg = CGFloat(44)
    static let row = CGFloat(44)
    static let field = CGFloat(44)
    static let item = CGFloat(44)
    static let pad = CGFloat(14)
    static let padIcon = CGFloat(12)
    static let text = CGFloat(15)
    static let minTarget = CGFloat(44)
  }

  enum Radius {
    static let sm = CGFloat(6)
    static let md = CGFloat(8)
    static let lg = CGFloat(10)
    static let xl = CGFloat(12)
    static let x2xl = CGFloat(16)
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

extension View {
  /// Grows the tap area to the touch target and lays out at that size, without changing how the control draws.
  func dsHitTarget() -> some View {
    frame(minWidth: DS.Control.minTarget, minHeight: DS.Control.minTarget).contentShape(Rectangle())
  }
}
