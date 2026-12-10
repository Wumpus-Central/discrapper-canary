r.d(e, { z: () => u, H: () => m });
var a = r(687966),
    n = r(323384),
    s = r(632015),
    l = r(31300),
    i = r(231483),
    o = r(430392),
    c = r(591138);
let d = {
        "server-calendar": "/assets/1d701ea289cc99e6.svg",
        "cowboy-chat-bot": "/assets/56e489e9c5907add.svg",
        "library-voice-channel": "/assets/5813258afff68797.svg",
        "flappy-discord": "/assets/b43659b526f2e936.svg",
        "no-yelling": "/assets/54b5cda688395473.svg",
        "what-should-we-play": "/assets/fcb9220c49b6460a.svg",
        "kd-tracker": "/assets/05c0d07952b2d93f.svg",
    },
    u = {
        games: a.GameControllerIcon,
        apps: n.AppsIcon,
        profile_widget: s.WidgetsIcon,
        overlay_widget: l.ScreenIcon,
        automod: i.ShieldIcon,
        chat_bot: o.RobotIcon,
    };
function m() {
    return (0, c.c)().map((t) => ({ ...t, image: d[t.id] }));
}
