var i = s(855986),
    r = s(73153),
    n = s(780964),
    u = s(843010),
    d = s(766075),
    a = s(287809);
let l = null,
    o = 0,
    c = 0,
    h = !1,
    p = null;
function C() {
    let t = null != l;
    return ((l = null), t);
}
class m extends i.Ay.Store {
    static displayName = "DiscordLabsFocusStore";
    initialize() {
        this.waitFor(a.default);
    }
    registerView() {
        return (
            (c += 1),
            () => {
                !((c -= 1) > 0) && ((h = !1), C() && this.emitChange());
            }
        );
    }
    markLoadedThisVisit() {
        h = !0;
    }
    hasLoadedThisVisit() {
        return h;
    }
    getRequest() {
        return l;
    }
    request(t) {
        ((p = a.default.getCurrentUser()?.id ?? null), (l = { labId: t, id: ++o }), this.emitChange());
    }
    consume(t) {
        l === t && (C(), this.emitChange());
    }
}
let O = new m(r.h, {
    LOGOUT: C,
    USER_SETTINGS_MODAL_CLOSE: C,
    CONNECTION_OPEN: () => p !== (a.default.getCurrentUser()?.id ?? null) && C(),
});
s.d(
    e,
    {},
    {
        D: function (t) {
            (((0, u.f)() && O.hasLoadedThisVisit()) || (0, d.openUserSettings)(n.WebUserSettings.DISCORD_LABS_CATEGORY),
                O.request(t));
        },
        U: O,
    },
);
