// Generated from tokens/tokens.ts. Do not edit.
package design.afief

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.spring
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

data class DsColors(
    val background: Color,
    val foreground: Color,
    val card: Color,
    val cardForeground: Color,
    val popover: Color,
    val popoverForeground: Color,
    val primary: Color,
    val primaryForeground: Color,
    val primaryHover: Color,
    val accentText: Color,
    val secondary: Color,
    val secondaryForeground: Color,
    val muted: Color,
    val mutedForeground: Color,
    val faint: Color,
    val accent: Color,
    val accentForeground: Color,
    val destructive: Color,
    val success: Color,
    val warning: Color,
    val border: Color,
    val input: Color,
    val ring: Color,
    val chart1: Color,
    val chart2: Color,
    val chart3: Color,
    val chart4: Color,
    val chart5: Color,
    val sidebar: Color,
    val sidebarForeground: Color,
    val sidebarPrimary: Color,
    val sidebarPrimaryForeground: Color,
    val sidebarAccent: Color,
    val sidebarAccentForeground: Color,
    val sidebarBorder: Color,
    val sidebarRing: Color,
)

enum class DsAccent(val label: String) { Ink("Ink"), Kopi("Kopi"), Sambal("Sambal"), Jett("Jett") }

private val lightAccents = mapOf(
    DsAccent.Ink to DsColors(
        background = Color(0xFFFBFDFF),
        foreground = Color(0xFF181A1C),
        card = Color(0xFFFFFFFF),
        cardForeground = Color(0xFF181A1C),
        popover = Color(0xFFFFFFFF),
        popoverForeground = Color(0xFF181A1C),
        primary = Color(0xFF0065CC),
        primaryForeground = Color(0xFFFCFCFC),
        primaryHover = Color(0xFF0158B2),
        accentText = Color(0xFF185FB3),
        secondary = Color(0xFFF0F3F6),
        secondaryForeground = Color(0xFF181A1C),
        muted = Color(0xFFF0F3F6),
        mutedForeground = Color(0xFF5D6166),
        faint = Color(0xFF7C8186),
        accent = Color(0xFFEBEDF0),
        accentForeground = Color(0xFF181A1C),
        destructive = Color(0xFFBE222A),
        success = Color(0xFF007440),
        warning = Color(0xFF825601),
        border = Color(0xFFDEE0E3),
        input = Color(0xFFD3D5D8),
        ring = Color(0xFF0065CC),
        chart1 = Color(0xFF0065CC),
        chart2 = Color(0xFF00B0A2),
        chart3 = Color(0xFFE4A339),
        chart4 = Color(0xFFC65CBF),
        chart5 = Color(0xFF54A859),
        sidebar = Color(0xFFF7F9FC),
        sidebarForeground = Color(0xFF181A1C),
        sidebarPrimary = Color(0xFF0065CC),
        sidebarPrimaryForeground = Color(0xFFFCFCFC),
        sidebarAccent = Color(0xFFEBEDF0),
        sidebarAccentForeground = Color(0xFF181A1C),
        sidebarBorder = Color(0xFFDEE0E3),
        sidebarRing = Color(0xFF0065CC),
    ),
    DsAccent.Kopi to DsColors(
        background = Color(0xFFFBFDFF),
        foreground = Color(0xFF181A1C),
        card = Color(0xFFFFFFFF),
        cardForeground = Color(0xFF181A1C),
        popover = Color(0xFFFFFFFF),
        popoverForeground = Color(0xFF181A1C),
        primary = Color(0xFF9F5000),
        primaryForeground = Color(0xFFFCFCFC),
        primaryHover = Color(0xFF8B4501),
        accentText = Color(0xFF934A01),
        secondary = Color(0xFFF0F3F6),
        secondaryForeground = Color(0xFF181A1C),
        muted = Color(0xFFF0F3F6),
        mutedForeground = Color(0xFF5D6166),
        faint = Color(0xFF7C8186),
        accent = Color(0xFFEBEDF0),
        accentForeground = Color(0xFF181A1C),
        destructive = Color(0xFFBE222A),
        success = Color(0xFF007440),
        warning = Color(0xFF825601),
        border = Color(0xFFDEE0E3),
        input = Color(0xFFD3D5D8),
        ring = Color(0xFF9F5000),
        chart1 = Color(0xFF9F5000),
        chart2 = Color(0xFF00B0A2),
        chart3 = Color(0xFFE4A339),
        chart4 = Color(0xFFC65CBF),
        chart5 = Color(0xFF54A859),
        sidebar = Color(0xFFF7F9FC),
        sidebarForeground = Color(0xFF181A1C),
        sidebarPrimary = Color(0xFF9F5000),
        sidebarPrimaryForeground = Color(0xFFFCFCFC),
        sidebarAccent = Color(0xFFEBEDF0),
        sidebarAccentForeground = Color(0xFF181A1C),
        sidebarBorder = Color(0xFFDEE0E3),
        sidebarRing = Color(0xFF9F5000),
    ),
    DsAccent.Sambal to DsColors(
        background = Color(0xFFFBFDFF),
        foreground = Color(0xFF181A1C),
        card = Color(0xFFFFFFFF),
        cardForeground = Color(0xFF181A1C),
        popover = Color(0xFFFFFFFF),
        popoverForeground = Color(0xFF181A1C),
        primary = Color(0xFFBE2323),
        primaryForeground = Color(0xFFFCFCFC),
        primaryHover = Color(0xFFA91518),
        accentText = Color(0xFFA5332E),
        secondary = Color(0xFFF0F3F6),
        secondaryForeground = Color(0xFF181A1C),
        muted = Color(0xFFF0F3F6),
        mutedForeground = Color(0xFF5D6166),
        faint = Color(0xFF7C8186),
        accent = Color(0xFFEBEDF0),
        accentForeground = Color(0xFF181A1C),
        destructive = Color(0xFFBE222A),
        success = Color(0xFF007440),
        warning = Color(0xFF825601),
        border = Color(0xFFDEE0E3),
        input = Color(0xFFD3D5D8),
        ring = Color(0xFFBE2323),
        chart1 = Color(0xFFBE2323),
        chart2 = Color(0xFF00B0A2),
        chart3 = Color(0xFFE4A339),
        chart4 = Color(0xFFC65CBF),
        chart5 = Color(0xFF54A859),
        sidebar = Color(0xFFF7F9FC),
        sidebarForeground = Color(0xFF181A1C),
        sidebarPrimary = Color(0xFFBE2323),
        sidebarPrimaryForeground = Color(0xFFFCFCFC),
        sidebarAccent = Color(0xFFEBEDF0),
        sidebarAccentForeground = Color(0xFF181A1C),
        sidebarBorder = Color(0xFFDEE0E3),
        sidebarRing = Color(0xFFBE2323),
    ),
    DsAccent.Jett to DsColors(
        background = Color(0xFFFBFDFF),
        foreground = Color(0xFF181A1C),
        card = Color(0xFFFFFFFF),
        cardForeground = Color(0xFF181A1C),
        popover = Color(0xFFFFFFFF),
        popoverForeground = Color(0xFF181A1C),
        primary = Color(0xFF007879),
        primaryForeground = Color(0xFFFCFCFC),
        primaryHover = Color(0xFF016869),
        accentText = Color(0xFF006F6F),
        secondary = Color(0xFFF0F3F6),
        secondaryForeground = Color(0xFF181A1C),
        muted = Color(0xFFF0F3F6),
        mutedForeground = Color(0xFF5D6166),
        faint = Color(0xFF7C8186),
        accent = Color(0xFFEBEDF0),
        accentForeground = Color(0xFF181A1C),
        destructive = Color(0xFFBE222A),
        success = Color(0xFF007440),
        warning = Color(0xFF825601),
        border = Color(0xFFDEE0E3),
        input = Color(0xFFD3D5D8),
        ring = Color(0xFF007879),
        chart1 = Color(0xFF007879),
        chart2 = Color(0xFF00B0A2),
        chart3 = Color(0xFFE4A339),
        chart4 = Color(0xFFC65CBF),
        chart5 = Color(0xFF54A859),
        sidebar = Color(0xFFF7F9FC),
        sidebarForeground = Color(0xFF181A1C),
        sidebarPrimary = Color(0xFF007879),
        sidebarPrimaryForeground = Color(0xFFFCFCFC),
        sidebarAccent = Color(0xFFEBEDF0),
        sidebarAccentForeground = Color(0xFF181A1C),
        sidebarBorder = Color(0xFFDEE0E3),
        sidebarRing = Color(0xFF007879),
    ),
)

private val darkAccents = mapOf(
    DsAccent.Ink to DsColors(
        background = Color(0xFF090A0C),
        foreground = Color(0xFFF1F4F7),
        card = Color(0xFF101113),
        cardForeground = Color(0xFFF1F4F7),
        popover = Color(0xFF17181B),
        popoverForeground = Color(0xFFF1F4F7),
        primary = Color(0xFF2171D2),
        primaryForeground = Color(0xFFFCFCFC),
        primaryHover = Color(0xFF1662BC),
        accentText = Color(0xFF70ABFB),
        secondary = Color(0xFF17181B),
        secondaryForeground = Color(0xFFF1F4F7),
        muted = Color(0xFF17181B),
        mutedForeground = Color(0xFFA5AAB0),
        faint = Color(0xFF71757A),
        accent = Color(0xFF1E2022),
        accentForeground = Color(0xFFF1F4F7),
        destructive = Color(0xFFD85C56),
        success = Color(0xFF5BC184),
        warning = Color(0xFFD29F53),
        border = Color(0xFF2D2F32),
        input = Color(0xFF3A3C3E),
        ring = Color(0xFF2171D2),
        chart1 = Color(0xFF2171D2),
        chart2 = Color(0xFF00B0A2),
        chart3 = Color(0xFFE4A339),
        chart4 = Color(0xFFC65CBF),
        chart5 = Color(0xFF54A859),
        sidebar = Color(0xFF101113),
        sidebarForeground = Color(0xFFF1F4F7),
        sidebarPrimary = Color(0xFF2171D2),
        sidebarPrimaryForeground = Color(0xFFFCFCFC),
        sidebarAccent = Color(0xFF1E2022),
        sidebarAccentForeground = Color(0xFFF1F4F7),
        sidebarBorder = Color(0xFF2D2F32),
        sidebarRing = Color(0xFF2171D2),
    ),
    DsAccent.Kopi to DsColors(
        background = Color(0xFF090A0C),
        foreground = Color(0xFFF1F4F7),
        card = Color(0xFF101113),
        cardForeground = Color(0xFFF1F4F7),
        popover = Color(0xFF17181B),
        popoverForeground = Color(0xFFF1F4F7),
        primary = Color(0xFFAE5901),
        primaryForeground = Color(0xFFFCFCFC),
        primaryHover = Color(0xFF994D00),
        accentText = Color(0xFFE89152),
        secondary = Color(0xFF17181B),
        secondaryForeground = Color(0xFFF1F4F7),
        muted = Color(0xFF17181B),
        mutedForeground = Color(0xFFA5AAB0),
        faint = Color(0xFF71757A),
        accent = Color(0xFF1E2022),
        accentForeground = Color(0xFFF1F4F7),
        destructive = Color(0xFFD85C56),
        success = Color(0xFF5BC184),
        warning = Color(0xFFD29F53),
        border = Color(0xFF2D2F32),
        input = Color(0xFF3A3C3E),
        ring = Color(0xFFAE5901),
        chart1 = Color(0xFFAE5901),
        chart2 = Color(0xFF00B0A2),
        chart3 = Color(0xFFE4A339),
        chart4 = Color(0xFFC65CBF),
        chart5 = Color(0xFF54A859),
        sidebar = Color(0xFF101113),
        sidebarForeground = Color(0xFFF1F4F7),
        sidebarPrimary = Color(0xFFAE5901),
        sidebarPrimaryForeground = Color(0xFFFCFCFC),
        sidebarAccent = Color(0xFF1E2022),
        sidebarAccentForeground = Color(0xFFF1F4F7),
        sidebarBorder = Color(0xFF2D2F32),
        sidebarRing = Color(0xFFAE5901),
    ),
    DsAccent.Sambal to DsColors(
        background = Color(0xFF090A0C),
        foreground = Color(0xFFF1F4F7),
        card = Color(0xFF101113),
        cardForeground = Color(0xFFF1F4F7),
        popover = Color(0xFF17181B),
        popoverForeground = Color(0xFFF1F4F7),
        primary = Color(0xFFC14039),
        primaryForeground = Color(0xFFFCFCFC),
        primaryHover = Color(0xFFAD342E),
        accentText = Color(0xFFF1867B),
        secondary = Color(0xFF17181B),
        secondaryForeground = Color(0xFFF1F4F7),
        muted = Color(0xFF17181B),
        mutedForeground = Color(0xFFA5AAB0),
        faint = Color(0xFF71757A),
        accent = Color(0xFF1E2022),
        accentForeground = Color(0xFFF1F4F7),
        destructive = Color(0xFFD85C56),
        success = Color(0xFF5BC184),
        warning = Color(0xFFD29F53),
        border = Color(0xFF2D2F32),
        input = Color(0xFF3A3C3E),
        ring = Color(0xFFC14039),
        chart1 = Color(0xFFC14039),
        chart2 = Color(0xFF00B0A2),
        chart3 = Color(0xFFE4A339),
        chart4 = Color(0xFFC65CBF),
        chart5 = Color(0xFF54A859),
        sidebar = Color(0xFF101113),
        sidebarForeground = Color(0xFFF1F4F7),
        sidebarPrimary = Color(0xFFC14039),
        sidebarPrimaryForeground = Color(0xFFFCFCFC),
        sidebarAccent = Color(0xFF1E2022),
        sidebarAccentForeground = Color(0xFFF1F4F7),
        sidebarBorder = Color(0xFF2D2F32),
        sidebarRing = Color(0xFFC14039),
    ),
    DsAccent.Jett to DsColors(
        background = Color(0xFF090A0C),
        foreground = Color(0xFFF1F4F7),
        card = Color(0xFF101113),
        cardForeground = Color(0xFFF1F4F7),
        popover = Color(0xFF17181B),
        popoverForeground = Color(0xFFF1F4F7),
        primary = Color(0xFF008282),
        primaryForeground = Color(0xFFFCFCFC),
        primaryHover = Color(0xFF017272),
        accentText = Color(0xFF04C1C2),
        secondary = Color(0xFF17181B),
        secondaryForeground = Color(0xFFF1F4F7),
        muted = Color(0xFF17181B),
        mutedForeground = Color(0xFFA5AAB0),
        faint = Color(0xFF71757A),
        accent = Color(0xFF1E2022),
        accentForeground = Color(0xFFF1F4F7),
        destructive = Color(0xFFD85C56),
        success = Color(0xFF5BC184),
        warning = Color(0xFFD29F53),
        border = Color(0xFF2D2F32),
        input = Color(0xFF3A3C3E),
        ring = Color(0xFF008282),
        chart1 = Color(0xFF008282),
        chart2 = Color(0xFF00B0A2),
        chart3 = Color(0xFFE4A339),
        chart4 = Color(0xFFC65CBF),
        chart5 = Color(0xFF54A859),
        sidebar = Color(0xFF101113),
        sidebarForeground = Color(0xFFF1F4F7),
        sidebarPrimary = Color(0xFF008282),
        sidebarPrimaryForeground = Color(0xFFFCFCFC),
        sidebarAccent = Color(0xFF1E2022),
        sidebarAccentForeground = Color(0xFFF1F4F7),
        sidebarBorder = Color(0xFF2D2F32),
        sidebarRing = Color(0xFF008282),
    ),
)

val LightColors = lightAccents.getValue(DsAccent.Ink)
val DarkColors = darkAccents.getValue(DsAccent.Ink)

@Composable
fun dsColors(accent: DsAccent = DsAccent.Ink): DsColors =
    (if (isSystemInDarkTheme()) darkAccents else lightAccents).getValue(accent)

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

object DsControl {
    val sm = 32.dp
    val md = 40.dp
    val lg = 44.dp
    val row = 44.dp
    val field = 44.dp
    val item = 44.dp
    val pad = 14.dp
    val padIcon = 12.dp
    val text = 15.sp
    val minTarget = 48.dp
}

object DsRadius {
    val sm = 6.dp
    val md = 8.dp
    val lg = 10.dp
    val xl = 12.dp
    val x2xl = 16.dp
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
    val snappy = spring<Float>(dampingRatio = 1f, stiffness = 438.6491f)
    val smooth = spring<Float>(dampingRatio = 1f, stiffness = 194.9551f)
    val playful = spring<Float>(dampingRatio = 0.8f, stiffness = 157.9137f)
    const val pressScale = 0.97f
    const val enterScale = 0.96f
}
