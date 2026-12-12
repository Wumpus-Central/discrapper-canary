r.d(t, { z: () => u, H: () => m });
var n = r(687966),
    l = r(323384),
    a = r(632015),
    s = r(31300),
    i = r(231483),
    o = r(430392),
    d = r(591138);
let c = {
        "server-calendar": "/assets/0fc9534e295eed12.svg",
        "cowboy-chat-bot": "/assets/3a64a2e70ac1112c.svg",
        "library-voice-channel": "/assets/131362789342ad70.svg",
        "flappy-discord": "/assets/b43659b526f2e936.svg",
        "no-yelling": "/assets/bfe4d6839083495f.svg",
        "what-should-we-play": "/assets/b44ac7de97a990a7.svg",
        "squad-finder": "/assets/57208e298a7d3e3b.svg",
        "quote-bot": "/assets/bf653e34c7f4e1c0.svg",
        "link-guard": "/assets/216b71901a4416a8.svg",
        "game-shelf": "/assets/a689532696ddc216.svg",
        "kd-tracker": "/assets/34732d16c25d695c.svg",
    },
    u = {
        games: n.GameControllerIcon,
        apps: l.AppsIcon,
        profile_widget: a.WidgetsIcon,
        overlay_widget: s.ScreenIcon,
        automod: i.ShieldIcon,
        chat_bot: o.RobotIcon,
    };
function m() {
    return (0, d.cH)().map((e) => ({ ...e, image: c[e.id] }));
}
