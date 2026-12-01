var r = n(855986),
    s = n(73153);
let i = new Map();
class o extends r.Ay.Store {
    getPrompt(e) {
        return i.get(e) ?? null;
    }
}
let l = new o(s.h, {
        CONJURE_PREVIEW_ADD_BOT_PROMPT_SET(e) {
            let { projectId: t, prompt: n } = e,
                r = i.get(t);
            return (r?.id !== n?.id || r?.reason !== n?.reason) && (null == n ? i.delete(t) : i.set(t, n), !0);
        },
    }),
    a = 221552 == n.j ? l : null;
n.d(t, {}, { A: a });
