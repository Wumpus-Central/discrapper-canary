l.d(e, { A: () => u });
var i = l(582128),
    s = l(855986),
    n = l(73153);
let r = { dismissedNoteIds: [] },
    a = r;
class d extends s.Ay.PersistedStore {
    static displayName = "ConjurePatchNoteDismissStore";
    static persistKey = "ConjurePatchNoteDismiss";
    initialize(t) {
        a = t ?? r;
    }
    getState() {
        return a;
    }
    isDismissed(t) {
        return a.dismissedNoteIds.includes(t);
    }
}
let o = new d(n.h, {
    CONJURE_PATCH_NOTE_DISMISS: function (t) {
        let { noteId: e } = t;
        return !a.dismissedNoteIds.includes(e) && ((a = { dismissedNoteIds: [...a.dismissedNoteIds, e] }), !0);
    },
});
function u() {
    let t = i.useMemo(() => [], []);
    return (0, s.bG)([o], () => t.find((t) => !o.isDismissed(t.id)) ?? null, [t]);
}
