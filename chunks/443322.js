var r = l(687966),
    n = l(323384),
    s = l(632015),
    t = l(31300),
    i = l(231483),
    o = l(430392),
    d = l(591138),
    c = l(188762),
    u = l(693182),
    m = l(729063),
    h = l(285270),
    p = l(649567),
    v = l(764050),
    x = l(155765),
    b = l(663979),
    f = l(271009),
    j = l(37943);
let N = {
        "server-calendar": x,
        "cowboy-chat-bot": l(60026),
        "library-voice-channel": j,
        "flappy-discord": u,
        "no-yelling": b,
        "what-should-we-play": p,
        "squad-finder": f,
        "quote-bot": v,
        "link-guard": h,
        "game-shelf": m,
        "kd-tracker": c,
    },
    y = {
        games: r.GameControllerIcon,
        apps: n.AppsIcon,
        profile_widget: s.WidgetsIcon,
        overlay_widget: t.ScreenIcon,
        automod: i.ShieldIcon,
        chat_bot: o.RobotIcon,
    };
l.d(
    a,
    {},
    {
        H: function () {
            return (0, d.cH)().map((e) => ({ ...e, image: N[e.id] }));
        },
        z: y,
    },
);
