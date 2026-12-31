t.d(s, { z: () => u, H: () => m });
var i = t(687966),
    a = t(323384),
    l = t(632015),
    n = t(31300),
    r = t(231483),
    d = t(430392),
    c = t(591138);
let o = {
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
        games: i.GameControllerIcon,
        apps: a.AppsIcon,
        profile_widget: l.WidgetsIcon,
        overlay_widget: n.ScreenIcon,
        automod: r.ShieldIcon,
        chat_bot: d.RobotIcon,
    };
function m() {
    return (0, c.cH)().map((e) => ({ ...e, image: o[e.id] }));
}
