var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(927813);
let o = { preferredRegions: null, lastTestTimestamp: null, lastGeoRankedOrder: null },
    d = o,
    u = +l.A.Millis.HOUR;
class c extends a.Ay.DeviceSettingsStore {
    static displayName = "RTCRegionStore";
    static persistKey = "RTCRegionStore";
    static migrations = [
        (e) => (
            e.preferredRegion ? (e.preferredRegions = [e.preferredRegion]) : (e.preferredRegions = null),
            delete e.preferredRegion,
            e
        ),
    ];
    initialize(e) {
        d = e ?? o;
    }
    shouldIncludePreferredRegion() {
        return null != d.preferredRegions;
    }
    getPreferredRegion() {
        return d.preferredRegions?.[0] ?? null;
    }
    getPreferredRegions() {
        return d.preferredRegions;
    }
    getRegion(e) {
        if (null != e) return e.substr(0, e.search(/\d/));
    }
    getUserAgnosticState() {
        return d;
    }
    shouldPerformLatencyTest(e) {
        return (
            null === d.preferredRegions ||
            !r().isEqual(e, d.lastGeoRankedOrder ?? []) ||
            Date.now() - (d.lastTestTimestamp ?? 0) >= u
        );
    }
}
let _ = new c(s.h, {
    RTC_LATENCY_TEST_COMPLETE: function (e) {
        (e.latencyRankedRegions.length > 0 &&
            ((d.lastGeoRankedOrder = e.geoRankedRegions), (d.preferredRegions = e.latencyRankedRegions)),
            (d.lastTestTimestamp = Date.now()));
    },
});
n.d(t, {}, { A: _ });
