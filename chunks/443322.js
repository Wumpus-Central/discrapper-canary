var r = n(687966),
    l = n(323384),
    a = n(632015),
    i = n(31300),
    s = n(231483),
    o = n(430392),
    c = n(591138),
    u = n(188762),
    d = n(693182),
    m = n(729063),
    h = n(285270),
    f = n(649567),
    g = n(764050),
    v = n(155765),
    p = n(663979),
    x = n(271009),
    b = n(37943),
    y = n(60026);
let j =
        221552 == n.j
            ? {
                  "server-calendar": v,
                  "cowboy-chat-bot": y,
                  "library-voice-channel": b,
                  "flappy-discord": d,
                  "no-yelling": p,
                  "what-should-we-play": f,
                  "squad-finder": x,
                  "quote-bot": g,
                  "link-guard": h,
                  "game-shelf": m,
                  "kd-tracker": u,
              }
            : null,
    N = {
        games: r.GameControllerIcon,
        apps: l.AppsIcon,
        profile_widget: a.WidgetsIcon,
        overlay_widget: i.ScreenIcon,
        automod: s.ShieldIcon,
        chat_bot: o.RobotIcon,
    };
n.d(
    t,
    {},
    {
        H: function () {
            return (0, c.cH)().map((e) => ({ ...e, image: j[e.id] }));
        },
        z: N,
    },
);
