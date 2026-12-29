var r = n(687966),
    a = n(323384),
    l = n(632015),
    s = n(31300),
    i = n(231483),
    o = n(430392),
    c = n(591138),
    u = n(188762),
    d = n(693182),
    m = n(729063),
    h = n(285270),
    f = n(649567),
    g = n(764050),
    x = n(155765),
    v = n(663979),
    p = n(271009),
    b = n(37943);
let j = {
        "server-calendar": x,
        "cowboy-chat-bot": n(60026),
        "library-voice-channel": b,
        "flappy-discord": d,
        "no-yelling": v,
        "what-should-we-play": f,
        "squad-finder": p,
        "quote-bot": g,
        "link-guard": h,
        "game-shelf": m,
        "kd-tracker": u,
    },
    y = {
        games: r.GameControllerIcon,
        apps: a.AppsIcon,
        profile_widget: l.WidgetsIcon,
        overlay_widget: s.ScreenIcon,
        automod: i.ShieldIcon,
        chat_bot: o.RobotIcon,
    };
n.d(
    t,
    {},
    {
        H: function () {
            return (0, c.cH)().map((e) => ({ ...e, image: j[e.id] }));
        },
        z: y,
    },
);
