var r = n(582128),
    l = n(139033),
    i = n(192308),
    a = n(626584),
    s = n(856383),
    u = n(794400),
    o = n(146587);
let c = new a.A("RevenueErrorBoundary.tsx");
class d extends r.PureComponent {
    state = { error: null, info: null };
    getSentryTags(e, t) {
        return { app_context: this.getSentryAppContext(), ...(t ? { crashed: "true" } : {}) };
    }
    getSentryExtras(e) {
        return e instanceof u.v && null != e.extraSentryInformation ? { ...e.extraSentryInformation } : {};
    }
    onErrorCaught(e, t, n) {}
    closeAndShowAlert() {
        ((0, i.s7)(),
            (0, l.A)({
                title: o.intl.string(o.t.iufib1),
                subtitle: o.intl.string(o.t.ZUEGFn),
                confirmText: o.intl.string(o.t.TyCVIq),
            }));
    }
    getErrorHandlingBehavior(e) {
        return e instanceof u.v ? e.errorHandlingBehavior : this.props.errorHandlingBehavior;
    }
    getCrashedFlag(e) {
        return "rethrow" === this.getErrorHandlingBehavior(e);
    }
    emitSentryException(e, t) {
        let n,
            { additionalAnalyticsData: r } = this.props,
            l = this.getCrashedFlag(e),
            i = this.getSentryExtras(e),
            a = {
                tags: this.getSentryTags(e, l),
                extra: { ...i, ...(r ?? {}), ...(null != t ? { reactErrorInfo: t } : {}) },
            };
        return (
            (e instanceof u.v && e.skipReportingToSentry) || (n = s.A.captureException(e, a)),
            c.error("Revenue error occurred:", { error: e, additionalErrorContext: i }),
            { sentryErrorOptions: a, sentryEventId: n }
        );
    }
    componentDidCatch(e, t) {
        let { sentryErrorOptions: n, sentryEventId: r } = this.emitSentryException(e, t);
        if (
            (this.onErrorCaught(e, t, r),
            this.setState({ error: e, info: t }),
            null != this.props.onErrorReported && this.props.onErrorReported(e, t, n),
            "rethrow" === this.getErrorHandlingBehavior(e))
        )
            throw e;
        this.closeAndShowAlert();
    }
    render() {
        return null != this.state.error
            ? null != this.props.renderCustomErrorComponent
                ? this.props.renderCustomErrorComponent(this.state.error, this.state.info)
                : null
            : this.props.children;
    }
}
n.d(t, {}, { z: d });
