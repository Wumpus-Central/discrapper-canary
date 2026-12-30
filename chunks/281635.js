i.d(s, { A: () => o });
var t = i(582128),
    n = i(855986),
    l = i(73153);
let r = { dismissedNoteIds: [] },
    a = r;
class d extends n.Ay.PersistedStore {
    static displayName = "ConjurePatchNoteDismissStore";
    static persistKey = "ConjurePatchNoteDismiss";
    initialize(e) {
        a = e ?? r;
    }
    getState() {
        return a;
    }
    isDismissed(e) {
        return a.dismissedNoteIds.includes(e);
    }
}
let c = new d(l.h, {
    CONJURE_PATCH_NOTE_DISMISS: function (e) {
        let { noteId: s } = e;
        return !a.dismissedNoteIds.includes(s) && ((a = { dismissedNoteIds: [...a.dismissedNoteIds, s] }), !0);
    },
});
function o() {
    let e = t.useMemo(() => [], []);
    return (0, n.bG)([c], () => e.find((e) => !c.isDismissed(e.id)) ?? null, [e]);
}
