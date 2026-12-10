var r = n(73153),
    l = n(435183),
    s = n(734057),
    i = n(576705),
    a = n(975189),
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
            if (!(null != (n = s.A.getChannel(e)) && n.type === o.rbe.GUILD_VOICE && i.A.can(o.xBc.MANAGE_CHANNELS, n)))
                return !1;
            if (s.A.getChannel(e)?.application_id === t) return !0;
            try {
                let n = await (0, l.RT)(e, { applicationId: t });
                return !0 === n.ok;
            } catch {
                return !1;
            }
        },
        tg: function (e, t) {
            r.h.dispatch({ type: "CONJURE_VOICE_CHANNEL_PIN_RESOLVED", projectId: e, outcome: t });
            try {
                let n = (0, a.KY)(e);
                if (null == n) throw Error("Not connected");
                n.sendVoiceChannelPinOutcome(t);
            } catch (t) {
                console.warn("[conjure] could not record the voice channel pin", e, t);
            }
        },
    },
);
