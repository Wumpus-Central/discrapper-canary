var r = n(855986),
    i = n(73153),
    s = n(780964),
    u = n(843010),
    a = n(766075),
    o = n(287809);
let l = null,
    d = 0,
    c = 0,
    p = null;
function f() {
    let e = null != l;
    return ((l = null), e);
}
class C extends r.Ay.Store {
    static displayName = "DiscordLabsFocusStore";
    initialize() {
        this.waitFor(o.default);
    }
    registerView() {
        return (
            (c += 1),
            () => {
                0 == (c -= 1) && f() && this.emitChange();
            }
        );
    }
    hasMountedView() {
        return c > 0;
    }
    getRequest() {
        return l;
    }
    request(e) {
        ((p = o.default.getCurrentUser()?.id ?? null), (l = { labId: e, id: ++d }), this.emitChange());
    }
    consume(e) {
        l === e && (f(), this.emitChange());
    }
}
let g = new C(i.h, {
    LOGOUT: f,
    USER_SETTINGS_MODAL_CLOSE: f,
    CONNECTION_OPEN: () => p !== (o.default.getCurrentUser()?.id ?? null) && f(),
});
n.d(
    t,
    {},
    {
        D: function (e) {
            (((0, u.f)() && g.hasMountedView()) || (0, a.openUserSettings)(s.WebUserSettings.DISCORD_LABS_CATEGORY),
                g.request(e));
        },
        U: g,
    },
);
