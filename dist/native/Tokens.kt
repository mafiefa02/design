// Generated from tokens/tokens.ts. Do not edit.
package design.afief

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

object LightColors {
    val background = Color(0xFFFCFCFD)
    val foreground = Color(0xFF18191D)
    val card = Color(0xFFFFFFFF)
    val cardForeground = Color(0xFF18191D)
    val popover = Color(0xFFFFFFFF)
    val popoverForeground = Color(0xFF18191D)
    val primary = Color(0xFF4C56D3)
    val primaryForeground = Color(0xFFFCFCFC)
    val secondary = Color(0xFFF1F2F4)
    val secondaryForeground = Color(0xFF18191D)
    val muted = Color(0xFFF1F2F4)
    val mutedForeground = Color(0xFF5E6067)
    val faint = Color(0xFF84868C)
    val accent = Color(0xFFEFF0F3)
    val accentForeground = Color(0xFF18191D)
    val destructive = Color(0xFFD4212D)
    val success = Color(0xFF008B4E)
    val warning = Color(0xFFC57800)
    val border = Color(0xFFE2E3E6)
    val input = Color(0xFFD8D9DC)
    val ring = Color(0xFF6A7BE5)
    val chart1 = Color(0xFF5E6DDD)
    val chart2 = Color(0xFF00A596)
    val chart3 = Color(0xFFD48E00)
    val chart4 = Color(0xFFBB4CB5)
    val chart5 = Color(0xFF409D48)
    val sidebar = Color(0xFFF7F8F9)
    val sidebarForeground = Color(0xFF18191D)
    val sidebarPrimary = Color(0xFF4C56D3)
    val sidebarPrimaryForeground = Color(0xFFFCFCFC)
    val sidebarAccent = Color(0xFFECEDEF)
    val sidebarAccentForeground = Color(0xFF18191D)
    val sidebarBorder = Color(0xFFE2E3E6)
    val sidebarRing = Color(0xFF6A7BE5)
}

object DarkColors {
    val background = Color(0xFF090A0C)
    val foreground = Color(0xFFF3F3F5)
    val card = Color(0xFF111114)
    val cardForeground = Color(0xFFF3F3F5)
    val popover = Color(0xFF151619)
    val popoverForeground = Color(0xFFF3F3F5)
    val primary = Color(0xFF5663DA)
    val primaryForeground = Color(0xFFFCFCFC)
    val secondary = Color(0xFF1D1E21)
    val secondaryForeground = Color(0xFFF3F3F5)
    val muted = Color(0xFF1D1E21)
    val mutedForeground = Color(0xFF9FA1A8)
    val faint = Color(0xFF72747B)
    val accent = Color(0xFF202225)
    val accentForeground = Color(0xFFF3F3F5)
    val destructive = Color(0xFFF05653)
    val success = Color(0xFF4EBE7D)
    val warning = Color(0xFFF2AF48)
    val border = Color(0x14FFFFFF)
    val input = Color(0x1FFFFFFF)
    val ring = Color(0xFF7C8FF4)
    val chart1 = Color(0xFF7587F3)
    val chart2 = Color(0xFF26BDAE)
    val chart3 = Color(0xFFF2AF48)
    val chart4 = Color(0xFFD773D0)
    val chart5 = Color(0xFF67BB6B)
    val sidebar = Color(0xFF0D0E11)
    val sidebarForeground = Color(0xFFF3F3F5)
    val sidebarPrimary = Color(0xFF5663DA)
    val sidebarPrimaryForeground = Color(0xFFFCFCFC)
    val sidebarAccent = Color(0xFF1D1E21)
    val sidebarAccentForeground = Color(0xFFF3F3F5)
    val sidebarBorder = Color(0x0FFFFFFF)
    val sidebarRing = Color(0xFF7C8FF4)
}

object DsText {
    val x2xs = Triple(11.sp, 16.sp, 0.01.em)
    val xs = Triple(12.sp, 16.sp, 0.em)
    val sm = Triple(13.sp, 20.sp, 0.em)
    val base = Triple(14.sp, 22.sp, -0.003.em)
    val lg = Triple(16.sp, 24.sp, -0.006.em)
    val xl = Triple(20.sp, 28.sp, -0.012.em)
    val x2xl = Triple(24.sp, 32.sp, -0.016.em)
    val x3xl = Triple(32.sp, 40.sp, -0.02.em)
    val x4xl = Triple(48.sp, 52.sp, -0.024.em)
    val x5xl = Triple(64.sp, 68.sp, -0.028.em)
}

object DsSpace {
    val s0 = 0.dp
    val s1 = 4.dp
    val s2 = 8.dp
    val s3 = 12.dp
    val s4 = 16.dp
    val s5 = 20.dp
    val s6 = 24.dp
    val s8 = 32.dp
    val s10 = 40.dp
    val s12 = 48.dp
    val s16 = 64.dp
    val s20 = 80.dp
    val s24 = 96.dp
}

object DsRadius {
    val xs = 4.dp
    val sm = 6.dp
    val md = 8.dp
    val lg = 10.dp
    val xl = 14.dp
    val full = 9999.dp
}

object DsMotion {
    const val press = 120
    const val exit = 120
    const val fast = 160
    const val base = 200
    const val slow = 300
    val easeOut = CubicBezierEasing(0.23f, 1f, 0.32f, 1f)
    val easeInOut = CubicBezierEasing(0.77f, 0f, 0.175f, 1f)
    val easeDrawer = CubicBezierEasing(0.32f, 0.72f, 0f, 1f)
    const val pressScale = 0.97f
    const val enterScale = 0.96f
}
