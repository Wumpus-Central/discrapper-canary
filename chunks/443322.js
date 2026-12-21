var n = r(687966),
    a = r(323384),
    l = r(632015),
    i = r(31300),
    s = r(231483),
    o = r(430392),
    c = r(591138),
    u = r(188762),
    d = r(693182),
    m = r(729063),
    h = r(285270),
    f = r(649567),
    g = r(764050),
    v = r(155765),
    p = r(663979),
    x = r(271009),
    b = r(37943),
    y = r(60026);
let j =
        221552 == r.j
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
        games: n.GameControllerIcon,
        apps: a.AppsIcon,
        profile_widget: l.WidgetsIcon,
        overlay_widget: i.ScreenIcon,
        automod: s.ShieldIcon,
        chat_bot: o.RobotIcon,
    };
r.d(
    t,
    {},
    {
        H: function () {
            return (0, c.cH)().map((e) => ({ ...e, image: j[e.id] }));
        },
        z: N,
    },
);
