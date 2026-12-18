var i = n(855986),
    r = n(73153);
n(886707);
var a = n(746080);
class s extends i.Ay.Store {
    static displayName = "CapGuildViewStore";
    initialize() {
        let { default: e } = n(287809);
        ((this.userStore = e), this.waitFor(e));
    }
    canAccess() {
        return !__OVERLAY__ && (this.userStore?.getCurrentUser()?.isStaff() ?? !1);
    }
    getModel() {
        return this.model;
    }
    setModel(e) {
        this.model = e;
    }
    resolveRoute(e) {
        return null != e && (0, a.jq)(e)
            ? { guildId: "@cap", route: [void 0, null] }
            : (this.model?.resolveRoute(e) ?? null);
    }
    getChannelList() {
        return this.readList?.();
    }
    setChannelList(e) {
        this.readList = e;
    }
}
let l = new s(r.h, {});
n.d(t, {}, { A: l });
