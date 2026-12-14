var i = n(73153),
    r = n(435183),
    l = n(734057),
    a = n(576705),
    s = n(975189),
    o = n(652215);
n.d(
    t,
    {},
    {
        O_: function (e) {
            if (null == e || "object" != typeof e) return;
            let { status: t, channel_id: n } = e;
            return "skipped" === t
                ? { status: t }
                : "pinned" === t && "string" == typeof n
                  ? { status: t, channelId: n }
                  : void 0;
        },
        pk: async function (e, t) {
            let n;
            if (!(null != (n = l.A.getChannel(e)) && n.type === o.rbe.GUILD_VOICE && a.A.can(o.xBc.MANAGE_CHANNELS, n)))
                return !1;
            if (l.A.getChannel(e)?.application_id === t) return !0;
            try {
                let n = await (0, r.RT)(e, { applicationId: t });
                return !0 === n.ok;
            } catch {
                return !1;
            }
        },
        tg: function (e, t) {
            i.h.dispatch({ type: "CONJURE_VOICE_CHANNEL_PIN_RESOLVED", projectId: e, outcome: t });
            try {
                let n = (0, s.KY)(e);
                if (null == n) throw Error("Not connected");
                n.sendVoiceChannelPinOutcome(t);
            } catch (t) {
                console.warn("[conjure] could not record the voice channel pin", e, t);
            }
        },
    },
);
