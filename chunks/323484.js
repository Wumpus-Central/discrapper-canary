var i = n(143133),
    r = n(734057),
    a = n(287809),
    s = n(562153),
    l = n(427262),
    o = n(835002),
    d = n(146587),
    u = n(437854),
    c = n(549462),
    _ = n(687718),
    E = n(682615);
n.d(
    t,
    {},
    {
        $: function (e, t, n) {
            let f = a.default.getUser(t),
                A = r.A.getChannel(n),
                h = s.Ay.getName(A?.guild_id, A?.id, f) ?? l.Ay.getGlobalName(f);
            switch (e) {
                case o.OB.IGNORE_SUCCESS:
                    return d.intl.formatToPlainString(d.t["+joqrP"], { username: h });
                case o.OB.UNIGNORE_SUCCESS:
                    return d.intl.formatToPlainString(d.t.THExKa, { username: h });
                case o.OB.BLOCK_SUCCESS:
                    return d.intl.formatToPlainString(d.t.XXPrIs, { username: h });
                case o.OB.UNBLOCK_SUCCESS:
                    return d.intl.formatToPlainString(d.t.uExcGX, { username: h });
                case o.OB.MUTE_SUCCESS:
                    return d.intl.formatToPlainString(d.t.X4NtYb, { username: h });
                case o.OB.UNMUTE_SUCCESS:
                    return d.intl.formatToPlainString(d.t.tRaBfY, { username: h });
                case o.OB.REPORT_SUCCESS:
                    return d.intl.formatToPlainString(d.t.FOptFU, { username: h });
                case o.OB.AGE_VERIFICATION_ERROR:
                    return d.intl.string((0, i.dU)(d.t.c6kn6F, c.default.IK9rxE));
                case o.OB.AGE_VERIFICATION_FAE_FAILED:
                    return d.intl.string(u.default["9F2y52"]);
                case o.OB.AGE_VERIFICATION_ID_FAILED:
                    return d.intl.string(u.default["40UKek"]);
                case o.OB.AGE_VERIFICATION_UNDERAGE:
                    return d.intl.string(u.default.XBGt7g);
                case o.OB.AGE_VERIFICATION_VERIFIED:
                    return d.intl.string(d.t["7nKAXx"]);
                case o.OB.GENERIC_ERROR:
                    return d.intl.string(d.t.zBpoc7);
                case o.OB.REPORT_TO_MOD_SUCCESS:
                    return d.intl.string(E.default.iBypeZ);
                case o.OB.SAFETY_FEEDBACK_SUCCESS:
                    return d.intl.string(d.t.TcFR5k);
                case o.OB.EXISTING_USER_AGE_GATE_SUCCESS:
                    return d.intl.string(d.t["susqq/"]);
                case o.OB.AGE_VERIFICATION_METHOD_UNAVAILABLE:
                    return d.intl.string(u.default.vVwFCK);
                case o.OB.FAMILY_CENTER_TEEN_SETTINGS_SAVE_ERROR:
                    return d.intl.string(_.default.fZG8IY);
                case o.OB.FAMILY_CENTER_TEEN_SETTINGS_LOAD_ERROR:
                    return d.intl.string(_.default.onKDuP);
                default:
                    return d.intl.string(d.t["+c5xtT"]);
            }
        },
    },
);
