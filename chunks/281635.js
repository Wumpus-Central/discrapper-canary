r.d(e, { A: () => d });
var a = r(582128),
    n = r(855986),
    s = r(73153);
let l = { dismissedNoteIds: [] },
    i = l;
class o extends n.Ay.PersistedStore {
    static displayName = "ConjurePatchNoteDismissStore";
    static persistKey = "ConjurePatchNoteDismiss";
    initialize(t) {
        i = t ?? l;
    }
    getState() {
        return i;
    }
    isDismissed(t) {
        return i.dismissedNoteIds.includes(t);
    }
}
let c = new o(s.h, {
    CONJURE_PATCH_NOTE_DISMISS: function (t) {
        let { noteId: e } = t;
        return !i.dismissedNoteIds.includes(e) && ((i = { dismissedNoteIds: [...i.dismissedNoteIds, e] }), !0);
    },
});
function d() {
    let t = a.useMemo(() => [], []);
    return (0, n.bG)([c], () => t.find((t) => !c.isDismissed(t.id)) ?? null, [t]);
}
