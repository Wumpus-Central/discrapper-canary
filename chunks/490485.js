var i = s(855986),
    r = s(73153),
    n = s(780964),
    u = s(843010),
    d = s(766075),
    l = s(287809);
let a = null,
    o = 0,
    c = 0,
    h = null;
function p() {
    let e = null != a;
    return ((a = null), e);
}
class C extends i.Ay.Store {
    static displayName = "DiscordLabsFocusStore";
    initialize() {
        this.waitFor(l.default);
    }
    registerView() {
        return (
            (c += 1),
            () => {
                0 == (c -= 1) && p() && this.emitChange();
            }
        );
    }
    hasMountedView() {
        return c > 0;
    }
    getRequest() {
        return a;
    }
    request(e) {
        ((h = l.default.getCurrentUser()?.id ?? null), (a = { labId: e, id: ++o }), this.emitChange());
    }
    consume(e) {
        a === e && (p(), this.emitChange());
    }
}
let O = new C(r.h, {
    LOGOUT: p,
    USER_SETTINGS_MODAL_CLOSE: p,
    CONNECTION_OPEN: () => h !== (l.default.getCurrentUser()?.id ?? null) && p(),
});
s.d(
    t,
    {},
    {
        D: function (e) {
            (((0, u.f)() && O.hasMountedView()) || (0, d.openUserSettings)(n.WebUserSettings.DISCORD_LABS_CATEGORY),
                O.request(e));
        },
        U: O,
    },
);
