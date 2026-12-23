var i = n(439372),
    r = n(181041),
    a = n(987741),
    s = n(461207),
    l = n(120570);
let o = [r.A, a.A, l.A];
function d() {
    let e = new Set();
    for (let t of o) for (let n of t.getRetainedConversationIds()) e.add(n);
    s.A.retainWhere((t) => e.has(t));
}
class u extends i.A {
    actions = {
        CHANNEL_CONVERSATIONS_FETCH_SUCCESS: d,
        CONVERSATION_PREVIEW_OPEN: d,
        CONVERSATION_FETCH_SUCCESS: d,
        CONVERSATION_FETCH_FAILURE: d,
        CONVERSATION_MESSAGES_FETCH_SUCCESS: d,
        SET_SELECTED_CONVERSATION: d,
        CLEAR_CONVERSATION_SELECTION: d,
        CHANNEL_SELECT: d,
        CHANNEL_DELETE: d,
        GUILD_DELETE: d,
        LOGOUT: d,
    };
}
let c = new u();
n.d(t, {}, { A: c });
