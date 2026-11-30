a.d(e, { A: () => d });
var r = a(582128),
    n = a(855986),
    l = a(73153);
let s = { dismissedNoteIds: [] },
    i = s;
class o extends n.Ay.PersistedStore {
    static displayName = "ConjurePatchNoteDismissStore";
    static persistKey = "ConjurePatchNoteDismiss";
    initialize(t) {
        i = t ?? s;
    }
    getState() {
        return i;
    }
    isDismissed(t) {
        return i.dismissedNoteIds.includes(t);
    }
}
let c = new o(l.h, {
    CONJURE_PATCH_NOTE_DISMISS: function (t) {
        let { noteId: e } = t;
        return !i.dismissedNoteIds.includes(e) && ((i = { dismissedNoteIds: [...i.dismissedNoteIds, e] }), !0);
    },
});
function d() {
    let t = r.useMemo(() => [], []);
    return (0, n.bG)([c], () => t.find((t) => !c.isDismissed(t.id)) ?? null, [t]);
}
