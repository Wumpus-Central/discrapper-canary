var i = n(855986),
    r = n(73153),
    a = n(408018),
    s = n(451909),
    l = n(253932),
    o = n(596344);
let d = {},
    u = {};
class c extends i.Ay.Store {
    initialize() {
        this.waitFor(o.A);
    }
    static displayName = "EditMessageStore";
    isEditing(e, t) {
        return d[e]?.messageId === t;
    }
    isEditingAny(e) {
        return null != d[e];
    }
    getEditingTextValue(e) {
        return d[e]?.textValue;
    }
    getEditingRichValue(e) {
        return d[e]?.richValue;
    }
    getEditingMessageId(e) {
        return d[e]?.messageId;
    }
    getEditingMessage(e) {
        let t = d[e];
        return null != t && null != t.messageId ? o.A.getMessage(e, t.messageId) : null;
    }
    getEditActionSource(e) {
        return u[e];
    }
}
let _ = new c(r.h, {
    MESSAGE_START_EDIT: function (e) {
        let { channelId: t, messageId: n, content: i, source: r } = e,
            o = l.D_.getSetting(),
            c = s.Ay.unparse(i, t);
        ((d[t] = { channelId: t, messageId: n, textValue: c, richValue: (0, a.x7)(o ? c : i) }), (u[t] = r));
    },
    MESSAGE_UPDATE_EDIT: function (e) {
        let { channelId: t, textValue: n, richValue: i } = e,
            r = d[t];
        if (null == r) return !1;
        d[t] = { ...r, textValue: n, richValue: i };
    },
    MESSAGE_END_EDIT: function (e) {
        let { channelId: t } = e;
        if (null == t || null == d[t]) return !1;
        (delete d[t], delete u[t]);
    },
    MESSAGE_DELETE: function (e) {
        let { channelId: t, id: n } = e;
        d[t]?.messageId === n && (delete d[t], delete u[t]);
    },
    LOGOUT: function () {
        ((d = {}), (u = {}));
    },
});
n.d(t, {}, { A: _ });
