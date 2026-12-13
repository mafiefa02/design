// Generated from tokens/tokens.ts. Do not edit.
package design.afief

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

object LightColors {
    val background = Color(0xFFFBFDFF)
    val foreground = Color(0xFF18191C)
    val card = Color(0xFFFFFFFF)
    val cardForeground = Color(0xFF18191C)
    val popover = Color(0xFFFFFFFF)
    val popoverForeground = Color(0xFF18191C)
    val primary = Color(0xFF4C56D3)
    val primaryForeground = Color(0xFFFCFCFC)
    val secondary = Color(0xFFF1F3F6)
    val secondaryForeground = Color(0xFF18191C)
    val muted = Color(0xFFF1F3F6)
    val mutedForeground = Color(0xFF5E6066)
    val faint = Color(0xFF7E8086)
    val accent = Color(0xFFECEDF1)
    val accentForeground = Color(0xFF18191C)
    val destructive = Color(0xFFBE222A)
    val success = Color(0xFF007737)
    val warning = Color(0xFF895300)
    val border = Color(0xFFDEE0E3)
    val input = Color(0xFFD3D5D8)
    val ring = Color(0xFF4C56D3)
    val chart1 = Color(0xFF4C56D3)
    val chart2 = Color(0xFF00B0A2)
    val chart3 = Color(0xFFE4A339)
    val chart4 = Color(0xFFC65CBF)
    val chart5 = Color(0xFF54A859)
    val sidebar = Color(0xFFF8F9FD)
    val sidebarForeground = Color(0xFF18191C)
    val sidebarPrimary = Color(0xFF4C56D3)
    val sidebarPrimaryForeground = Color(0xFFFCFCFC)
    val sidebarAccent = Color(0xFFECEDF1)
    val sidebarAccentForeground = Color(0xFF18191C)
    val sidebarBorder = Color(0xFFDEE0E3)
    val sidebarRing = Color(0xFF4C56D3)
}

object DarkColors {
    val background = Color(0xFF090A0C)
    val foreground = Color(0xFFF2F3F7)
    val card = Color(0xFF0F1012)
    val cardForeground = Color(0xFFF2F3F7)
    val popover = Color(0xFF151618)
    val popoverForeground = Color(0xFFF2F3F7)
    val primary = Color(0xFF5766D3)
    val primaryForeground = Color(0xFFFCFCFC)
    val secondary = Color(0xFF151618)
    val secondaryForeground = Color(0xFFF2F3F7)
    val muted = Color(0xFF151618)
    val mutedForeground = Color(0xFFA7A9B0)
    val faint = Color(0xFF72747B)
    val accent = Color(0xFF1B1C1E)
    val accentForeground = Color(0xFFF2F3F7)
    val destructive = Color(0xFFD85C56)
    val success = Color(0xFF5BC184)
    val warning = Color(0xFFD29F53)
    val border = Color(0xFF292A2D)
    val input = Color(0xFF363739)
    val ring = Color(0xFF5766D3)
    val chart1 = Color(0xFF5766D3)
    val chart2 = Color(0xFF00B0A2)
    val chart3 = Color(0xFFE4A339)
    val chart4 = Color(0xFFC65CBF)
    val chart5 = Color(0xFF54A859)
    val sidebar = Color(0xFF0F1012)
    val sidebarForeground = Color(0xFFF2F3F7)
    val sidebarPrimary = Color(0xFF5766D3)
    val sidebarPrimaryForeground = Color(0xFFFCFCFC)
    val sidebarAccent = Color(0xFF1B1C1E)
    val sidebarAccentForeground = Color(0xFFF2F3F7)
    val sidebarBorder = Color(0xFF292A2D)
    val sidebarRing = Color(0xFF5766D3)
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
    val sm = 4.dp
    val md = 6.dp
    val lg = 8.dp
    val xl = 10.dp
    val x2xl = 14.dp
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
