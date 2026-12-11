(n.d(t, {
    Tk: () => T,
    Q4: () => h,
    tA: () => p,
    Tv: () => N,
    GC: () => I,
    lq: () => C,
    Ly: () => m,
    _3: () => S,
    sb: () => g,
}),
    n(321073));
var i = n(284009),
    r = n.n(i),
    a = n(839848),
    s = n(997649),
    l = n(786661),
    o = n(510373),
    d = n(107823),
    c = n(405956),
    u = n(45926),
    _ = n(557329),
    E = n(781183),
    A = n(696016);
let f = [l.E, o.e, d.S, c.P];
function h(e, t) {
    if (null == e) return;
    let n = f.find((t) => t.applicationIds.includes(e));
    return n?.create(t);
}
function I(e) {
    return null != e && f.some((t) => t.applicationIds.includes(e));
}
function p(e) {
    r()(null != e.decision, "clip missing .decision");
    let t = e.decision.timestamp - e.length;
    return null != e.editMetadata
        ? { startMs: t + 1e3 * e.editMetadata.start, endMs: t + 1e3 * e.editMetadata.end }
        : { startMs: t, endMs: e.decision.timestamp };
}
function m(e, t, n, i) {
    let l,
        o = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
        { requestedCount: d = 3, preTrimmedSignalsByFilepath: c, debug: f = !1 } = o,
        I = { ...(0, u.A)(), ...o.config },
        m = [],
        g = [...t.gameEventData].sort((e, t) => e.timestamp_ms - t.timestamp_ms),
        T = h(i, g),
        O = null != T ? g : [],
        R = Number.MAX_VALUE,
        y = -Number.MAX_VALUE;
    for (let e in t.audioModelDataPerUser) {
        let n = t.audioModelDataPerUser[e];
        for (let e of [n.laughterData, n.shoutingData, n.rmsData])
            0 !== e.length && ((R = Math.min(R, e[0].timestamp_ms)), (y = Math.max(y, e[e.length - 1].timestamp_ms)));
    }
    null != T && R <= y && (l = T.calculateModifiers?.(R, y));
    let L = (function (e) {
        if (null == e) return () => 1;
        let t = new Map(e.map((e) => [e.timestamp_ms, e.modifier]));
        return (e) => t.get(1e3 * Math.floor(e / 1e3)) ?? 1;
    })(l);
    function b(e) {
        return T?.eventScoreMultiplier?.(e) ?? 1;
    }
    function D(e) {
        return T?.canAnchorReaction(e) ?? !1;
    }
    for (let i of e) {
        let e;
        r()(null != i.decision, "candidate clip missing .decision");
        let l = i.decision.timestamp,
            o = l - i.length;
        function v(e, n) {
            let a = c?.[i.filepath],
                s = {};
            if (null != a) {
                let t = 1e3 * Math.floor(o / 1e3);
                function l(i) {
                    return N(
                        i.map((e) => ({ ...e, timestamp_ms: e.timestamp_ms + t })),
                        e,
                        n,
                    );
                }
                for (let e in a.audioModelDataPerUser) {
                    let t = a.audioModelDataPerUser[e];
                    s[e] = { laughterData: l(t.laughterData), shoutingData: l(t.shoutingData), rmsData: l(t.rmsData) };
                }
            } else
                for (let i in t.audioModelDataPerUser) {
                    let r = t.audioModelDataPerUser[i];
                    s[i] = {
                        laughterData: N(r.laughterData, e, n),
                        shoutingData: N(r.shoutingData, e, n),
                        rmsData: N(r.rmsData, e, n),
                    };
                }
            let d = (function (e) {
                    let t = Number.MAX_VALUE,
                        n = -Number.MAX_VALUE;
                    for (let i in e) {
                        let r = e[i];
                        for (let e of [r.laughterData, r.shoutingData, r.rmsData])
                            0 !== e.length &&
                                (e[0].timestamp_ms < t && (t = e[0].timestamp_ms),
                                e[e.length - 1].timestamp_ms > n && (n = e[e.length - 1].timestamp_ms));
                    }
                    if (t === Number.MAX_VALUE || n === -Number.MAX_VALUE) return e;
                    r()(t % 1e3 == 0 && n % 1e3 == 0, "bad timestamps!");
                    let i = (n - t) / 1e3 + 1,
                        a = {};
                    for (let n in e) {
                        let r = e[n];
                        a[n] = {
                            laughterData: C(r.laughterData, t, i),
                            shoutingData: C(r.shoutingData, t, i),
                            rmsData: C(r.rmsData, t, i),
                        };
                    }
                    return a;
                })(s),
                u = Object.keys(d),
                _ = [],
                E = [],
                A = [];
            for (let e of u) {
                let t = d[e];
                (_.push(t.laughterData.map((e) => e.value)),
                    E.push(t.shoutingData.map((e) => e.value)),
                    A.push(t.rmsData.map((e) => e.value)));
            }
            let f = u.length > 0 ? d[u[0]] : void 0;
            return {
                userIds: u,
                pLaughter: _,
                pShouting: E,
                rms: A,
                gridStartMs: f?.laughterData[0]?.timestamp_ms,
                chunkCount: f?.laughterData.length ?? 0,
            };
        }
        let { startMs: d, endMs: u } = p(i),
            { userIds: h, pLaughter: g, pShouting: T, rms: S, gridStartMs: R, chunkCount: y } = v(d, u),
            P = h.indexOf(n),
            M = (0, s.pY)(O, d, u),
            U = M.filter(D);
        null != R &&
            y > 0 &&
            U.length > 0 &&
            (e = U.map((e) => Math.max(0, Math.min(y - 1, Math.round((e.timestamp_ms - R) / 1e3)))));
        let w = (0, a.C0)(t.participationByClipId[i.id], { startMs: d, endMs: u }),
            G = (function (e, t) {
                let n,
                    { pLaughter: i, pShouting: r, rms: a, main: s, gameEventChunks: l } = e,
                    o = e.participantCount ?? i.length;
                if (0 === i.length)
                    return {
                        audioScore: 0,
                        components: { mainEventScore: 0, reactionScore: 0, coOccurrenceScore: 0 },
                        debug: {
                            pGatedLaughter: [],
                            pGatedShouting: [],
                            intensityLaughter: [],
                            intensityShouting: [],
                            rmsWeighted: [],
                            mainEvents: [],
                            reactionAnchors: [],
                            coContribPerChunk: [],
                        },
                    };
                let d = (0, _.br)(i, t, t.laughterEventThreshold),
                    c = (0, _.br)(r, t, t.shoutingEventThreshold),
                    u = t.requireAttribution ? (0, _.bU)(a, t) : void 0,
                    E = null != u ? (0, _.ei)(d, u) : d,
                    A = null != u ? (0, _.ei)(c, u) : c,
                    f = (0, _.v$)(a, t),
                    h = (0, _.Dk)(E, f),
                    I = (0, _.Dk)(A, f),
                    {
                        mainEventScore: p,
                        anchors: m,
                        events: g,
                    } = (0, _.aT)({ laughter: E, shouting: A }, { laughter: h, shouting: I }, s, t),
                    T = t.gameEventsAsReactionAnchors && null != l ? l.map((e) => ({ tStart: e, tEnd: e })) : [],
                    S = (0, _.Mf)([...m, ...T], t.eventChainGapChunks),
                    N = (0, _.tf)(S, h, I, s, t),
                    { laughter: C, shouting: O } = (0, _.Lj)(d, c, a, t),
                    { coOccurrenceScore: R, coContribPerChunk: y } = (0, _.k0)(C, O, t),
                    L = p,
                    b = N;
                if (t.normalizeComponents) {
                    ((L = (p - t.sMainMedian) / t.sMainIqr), (b = (N - t.sReactionMedian) / t.sReactionIqr));
                    let e = Math.max(1, o - 1);
                    n = (R - t.sCoMedianPerPair * e) / (t.sCoIqrPerPair * e);
                } else n = Math.log1p(R);
                let D = o <= 1,
                    v = D ? t.soloReactionWeight : t.reactionWeight,
                    P = D ? t.soloCoOccurrenceWeight : t.coOccurrenceWeight;
                return {
                    audioScore: t.mainWeight * L + v * b + P * n,
                    components: t.normalizeComponents
                        ? { mainEventScore: L, reactionScore: b, coOccurrenceScore: n }
                        : { mainEventScore: p, reactionScore: N, coOccurrenceScore: R },
                    debug: {
                        pGatedLaughter: E,
                        pGatedShouting: A,
                        intensityLaughter: h,
                        intensityShouting: I,
                        rmsWeighted: f,
                        mainEvents: g,
                        reactionAnchors: S,
                        coContribPerChunk: y,
                    },
                };
            })({ pLaughter: g, pShouting: T, rms: S, main: P, gameEventChunks: e, participantCount: w }, I),
            x = (function (e, t, n) {
                let i = 0;
                for (let r of e) {
                    let e = t(r.timestamp_ms),
                        a = n(r);
                    i += (r.score ?? 0) * e * a;
                }
                return i;
            })(M, L, b),
            k = (0.5 + (0, E.ry)(G.audioScore)) * (1 + Math.tanh(x / I.gameSquashScale)) - 0.5,
            F = v(o, i.decision.timestamp),
            B = F.gridStartMs,
            V =
                null != B
                    ? (function (e, t) {
                          let { pLaughter: n, pShouting: i, rms: r } = e;
                          if (0 === n.length) return [];
                          let a = (0, _.br)(n, t, t.laughterEventThreshold),
                              s = (0, _.br)(i, t, t.shoutingEventThreshold);
                          return (0, _.e3)((0, _.Lj)(a, s, r, t), t);
                      })({ pLaughter: F.pLaughter, pShouting: F.pShouting, rms: F.rms }, I).map((e) => ({
                          type: "laughter" === e.emotion ? A.Gy.LAUGHTER : A.Gy.SHOUTING,
                          userId: F.userIds[e.channel],
                          startMs: B + 1e3 * e.tStart,
                          endMs: Math.min(l, B + (e.tEnd + 1) * 1e3),
                          peakMs: B + 1e3 * e.peakT,
                          peakConfidence: e.peakV,
                      }))
                    : [],
            H = {
                clip: { ...i, max_n_participants: w },
                score: k,
                audioScore: G.audioScore,
                gameEventsScore: x,
                hasAudio: g.length > 0,
                hasGameEvents: M.length > 0,
                audioEvents: V,
            };
        if (f) {
            H.components = { ...G.components, gameEventsScore: x };
            let e = null != R ? (R - d) / 1e3 : 0;
            H.debug = {
                ...G.debug,
                userIds: h,
                tsSec: Array.from({ length: y }, (t, n) => e + n),
                pLaughter: g,
                pShouting: T,
                rms: S,
            };
        }
        m.push(H);
    }
    m.sort((e, t) => t.score - e.score);
    let P = S(m, I, d, T?.gameAxisScoreThreshold);
    return { allClipsRanked: m, selected: P };
}
function g(e, t, n, i) {
    function r(t) {
        return [...e].sort((e, n) => t(n) - t(e));
    }
    let a = {
            axis: "mixed",
            ranked: r((e) => e.score),
            eligible: (e) => e.hasAudio && e.hasGameEvents && e.score >= t.mixedThreshold,
            quota: 2,
        },
        s = {
            axis: "audio",
            ranked: r((e) => e.audioScore),
            eligible: (e) => e.hasAudio && e.audioScore > t.audioThreshold,
            quota: n,
        };
    return null != i
        ? [a, { axis: "game", ranked: r((e) => e.gameEventsScore), eligible: (e) => e.gameEventsScore >= i, quota: 1 }]
        : [{ ...a, quota: n }, s];
}
function T(e, t) {
    let n = p(e),
        i = p(t);
    return Math.min(n.endMs, i.endMs) - Math.max(n.startMs, i.startMs) >= 5e3;
}
function S(e, t, n, i) {
    let r = g(e, t, n, i),
        a = [],
        s = new Set();
    function l(e) {
        let t = e.ranked.find((t) => !s.has(t) && e.eligible(t) && !a.some((e) => T(t.clip, e.clip)));
        return null != t && ((t.selectedVia = e.axis), a.push(t), s.add(t), !0);
    }
    let o = r.map((e) => e.quota),
        d = !0;
    for (; a.length < n && d;) {
        d = !1;
        for (let e = 0; e < r.length && a.length !== n; e++) !(o[e] <= 0) && l(r[e]) && (o[e]--, (d = !0));
    }
    for (d = !0; a.length < n && d;)
        for (let e of ((d = !1), r)) {
            if (a.length === n) break;
            l(e) && (d = !0);
        }
    return a;
}
function N(e, t, n) {
    return e.filter((e) => e.timestamp_ms >= t && e.timestamp_ms <= n);
}
function C(e, t, n) {
    let i = [],
        a = 0;
    for (let s = 0; s < n; s++) {
        let n = t + 1e3 * s,
            l = e[a];
        null != l && l.timestamp_ms === n
            ? (i.push({ ...l }), a++)
            : (null != l && r()(l.timestamp_ms % 1e3 == 0, `bad timestamp! ${l.timestamp_ms}`),
              i.push({ value: 0, timestamp_ms: n }));
    }
    return (r()(i.length === n, "bad track!"), i);
}
