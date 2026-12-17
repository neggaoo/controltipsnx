var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all) __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target, mod));
var define_process_env_default;
var init_define_process_env = __esm({ "<define:process.env>"() {
  define_process_env_default = {};
} });
var require_index_browser = __commonJS({ "node_modules/@prisma/client/runtime/index-browser.js"(exports, module) {
  "use strict";
  init_define_process_env();
  var de = Object.defineProperty;
  var We = Object.getOwnPropertyDescriptor;
  var Ge = Object.getOwnPropertyNames;
  var Je = Object.prototype.hasOwnProperty;
  var Me = (e, n2) => {
    for (var i in n2) de(e, i, { get: n2[i], enumerable: true });
  };
  var Xe = (e, n2, i, t) => {
    if (n2 && typeof n2 == "object" || typeof n2 == "function") for (let r of Ge(n2)) !Je.call(e, r) && r !== i && de(e, r, { get: () => n2[r], enumerable: !(t = We(n2, r)) || t.enumerable });
    return e;
  };
  var Ke = (e) => Xe(de({}, "__esModule", { value: true }), e);
  var Xn = {};
  Me(Xn, { Decimal: () => je, Public: () => he, getRuntime: () => be, makeStrictEnum: () => Pe, objectEnumValues: () => Oe });
  module.exports = Ke(Xn);
  var he = {};
  Me(he, { validator: () => Ce });
  function Ce(...e) {
    return (n2) => n2;
  }
  var ne = /* @__PURE__ */ Symbol();
  var pe = /* @__PURE__ */ new WeakMap();
  var ge = class {
    constructor(n2) {
      n2 === ne ? pe.set(this, "Prisma.".concat(this._getName())) : pe.set(this, "new Prisma.".concat(this._getNamespace(), ".").concat(this._getName(), "()"));
    }
    _getName() {
      return this.constructor.name;
    }
    toString() {
      return pe.get(this);
    }
  };
  var G = class extends ge {
    _getNamespace() {
      return "NullTypes";
    }
  };
  var J = class extends G {
  };
  me(J, "DbNull");
  var X = class extends G {
  };
  me(X, "JsonNull");
  var K = class extends G {
  };
  me(K, "AnyNull");
  var Oe = { classes: { DbNull: J, JsonNull: X, AnyNull: K }, instances: { DbNull: new J(ne), JsonNull: new X(ne), AnyNull: new K(ne) } };
  function me(e, n2) {
    Object.defineProperty(e, "name", { value: n2, configurable: true });
  }
  var xe = /* @__PURE__ */ new Set(["toJSON", "$$typeof", "asymmetricMatch", Symbol.iterator, Symbol.toStringTag, Symbol.isConcatSpreadable, Symbol.toPrimitive]);
  function Pe(e) {
    return new Proxy(e, { get(n2, i) {
      if (i in n2) return n2[i];
      if (!xe.has(i)) throw new TypeError("Invalid enum value: ".concat(String(i)));
    } });
  }
  var Qe = "Cloudflare-Workers";
  var Ye = "node";
  function Re() {
    var e, n2, i;
    return typeof Netlify == "object" ? "netlify" : typeof EdgeRuntime == "string" ? "edge-light" : ((e = globalThis.navigator) == null ? void 0 : e.userAgent) === Qe ? "workerd" : globalThis.Deno ? "deno" : globalThis.__lagon__ ? "lagon" : ((i = (n2 = globalThis.process) == null ? void 0 : n2.release) == null ? void 0 : i.name) === Ye ? "node" : globalThis.Bun ? "bun" : globalThis.fastly ? "fastly" : "unknown";
  }
  var ze = { node: "Node.js", workerd: "Cloudflare Workers", deno: "Deno and Deno Deploy", netlify: "Netlify Edge Functions", "edge-light": "Edge Runtime (Vercel Edge Functions, Vercel Edge Middleware, Next.js (Pages Router) Edge API Routes, Next.js (App Router) Edge Route Handlers or Next.js Middleware)" };
  function be() {
    let e = Re();
    return { id: e, prettyName: ze[e] || e, isEdge: ["workerd", "deno", "netlify", "edge-light"].includes(e) };
  }
  var H2 = 9e15;
  var $ = 1e9;
  var we = "0123456789abcdef";
  var te = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058";
  var re = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789";
  var Ne = { precision: 20, rounding: 4, modulo: 1, toExpNeg: -7, toExpPos: 21, minE: -H2, maxE: H2, crypto: false };
  var Te;
  var Z;
  var w = true;
  var oe = "[DecimalError] ";
  var V = oe + "Invalid argument: ";
  var Le = oe + "Precision limit exceeded";
  var De = oe + "crypto unavailable";
  var Fe = "[object Decimal]";
  var b = Math.floor;
  var C = Math.pow;
  var ye = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i;
  var en = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i;
  var nn = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i;
  var Ie = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
  var D = 1e7;
  var m = 7;
  var tn = 9007199254740991;
  var rn = te.length - 1;
  var ve = re.length - 1;
  var h = { toStringTag: Fe };
  h.absoluteValue = h.abs = function() {
    var e = new this.constructor(this);
    return e.s < 0 && (e.s = 1), p(e);
  };
  h.ceil = function() {
    return p(new this.constructor(this), this.e + 1, 2);
  };
  h.clampedTo = h.clamp = function(e, n2) {
    var i, t = this, r = t.constructor;
    if (e = new r(e), n2 = new r(n2), !e.s || !n2.s) return new r(NaN);
    if (e.gt(n2)) throw Error(V + n2);
    return i = t.cmp(e), i < 0 ? e : t.cmp(n2) > 0 ? n2 : new r(t);
  };
  h.comparedTo = h.cmp = function(e) {
    var n2, i, t, r, s2 = this, o = s2.d, u = (e = new s2.constructor(e)).d, l = s2.s, f = e.s;
    if (!o || !u) return !l || !f ? NaN : l !== f ? l : o === u ? 0 : !o ^ l < 0 ? 1 : -1;
    if (!o[0] || !u[0]) return o[0] ? l : u[0] ? -f : 0;
    if (l !== f) return l;
    if (s2.e !== e.e) return s2.e > e.e ^ l < 0 ? 1 : -1;
    for (t = o.length, r = u.length, n2 = 0, i = t < r ? t : r; n2 < i; ++n2) if (o[n2] !== u[n2]) return o[n2] > u[n2] ^ l < 0 ? 1 : -1;
    return t === r ? 0 : t > r ^ l < 0 ? 1 : -1;
  };
  h.cosine = h.cos = function() {
    var e, n2, i = this, t = i.constructor;
    return i.d ? i.d[0] ? (e = t.precision, n2 = t.rounding, t.precision = e + Math.max(i.e, i.sd()) + m, t.rounding = 1, i = sn(t, $e(t, i)), t.precision = e, t.rounding = n2, p(Z == 2 || Z == 3 ? i.neg() : i, e, n2, true)) : new t(1) : new t(NaN);
  };
  h.cubeRoot = h.cbrt = function() {
    var e, n2, i, t, r, s2, o, u, l, f, c = this, a = c.constructor;
    if (!c.isFinite() || c.isZero()) return new a(c);
    for (w = false, s2 = c.s * C(c.s * c, 1 / 3), !s2 || Math.abs(s2) == 1 / 0 ? (i = O(c.d), e = c.e, (s2 = (e - i.length + 1) % 3) && (i += s2 == 1 || s2 == -2 ? "0" : "00"), s2 = C(i, 1 / 3), e = b((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), s2 == 1 / 0 ? i = "5e" + e : (i = s2.toExponential(), i = i.slice(0, i.indexOf("e") + 1) + e), t = new a(i), t.s = c.s) : t = new a(s2.toString()), o = (e = a.precision) + 3; ; ) if (u = t, l = u.times(u).times(u), f = l.plus(c), t = S(f.plus(c).times(u), f.plus(l), o + 2, 1), O(u.d).slice(0, o) === (i = O(t.d)).slice(0, o)) if (i = i.slice(o - 3, o + 1), i == "9999" || !r && i == "4999") {
      if (!r && (p(u, e + 1, 0), u.times(u).times(u).eq(c))) {
        t = u;
        break;
      }
      o += 4, r = 1;
    } else {
      (!+i || !+i.slice(1) && i.charAt(0) == "5") && (p(t, e + 1, 1), n2 = !t.times(t).times(t).eq(c));
      break;
    }
    return w = true, p(t, e, a.rounding, n2);
  };
  h.decimalPlaces = h.dp = function() {
    var e, n2 = this.d, i = NaN;
    if (n2) {
      if (e = n2.length - 1, i = (e - b(this.e / m)) * m, e = n2[e], e) for (; e % 10 == 0; e /= 10) i--;
      i < 0 && (i = 0);
    }
    return i;
  };
  h.dividedBy = h.div = function(e) {
    return S(this, new this.constructor(e));
  };
  h.dividedToIntegerBy = h.divToInt = function(e) {
    var n2 = this, i = n2.constructor;
    return p(S(n2, new i(e), 0, 1, 1), i.precision, i.rounding);
  };
  h.equals = h.eq = function(e) {
    return this.cmp(e) === 0;
  };
  h.floor = function() {
    return p(new this.constructor(this), this.e + 1, 3);
  };
  h.greaterThan = h.gt = function(e) {
    return this.cmp(e) > 0;
  };
  h.greaterThanOrEqualTo = h.gte = function(e) {
    var n2 = this.cmp(e);
    return n2 == 1 || n2 === 0;
  };
  h.hyperbolicCosine = h.cosh = function() {
    var e, n2, i, t, r, s2 = this, o = s2.constructor, u = new o(1);
    if (!s2.isFinite()) return new o(s2.s ? 1 / 0 : NaN);
    if (s2.isZero()) return u;
    i = o.precision, t = o.rounding, o.precision = i + Math.max(s2.e, s2.sd()) + 4, o.rounding = 1, r = s2.d.length, r < 32 ? (e = Math.ceil(r / 3), n2 = (1 / fe(4, e)).toString()) : (e = 16, n2 = "2.3283064365386962890625e-10"), s2 = j(o, 1, s2.times(n2), new o(1), true);
    for (var l, f = e, c = new o(8); f--; ) l = s2.times(s2), s2 = u.minus(l.times(c.minus(l.times(c))));
    return p(s2, o.precision = i, o.rounding = t, true);
  };
  h.hyperbolicSine = h.sinh = function() {
    var e, n2, i, t, r = this, s2 = r.constructor;
    if (!r.isFinite() || r.isZero()) return new s2(r);
    if (n2 = s2.precision, i = s2.rounding, s2.precision = n2 + Math.max(r.e, r.sd()) + 4, s2.rounding = 1, t = r.d.length, t < 3) r = j(s2, 2, r, r, true);
    else {
      e = 1.4 * Math.sqrt(t), e = e > 16 ? 16 : e | 0, r = r.times(1 / fe(5, e)), r = j(s2, 2, r, r, true);
      for (var o, u = new s2(5), l = new s2(16), f = new s2(20); e--; ) o = r.times(r), r = r.times(u.plus(o.times(l.times(o).plus(f))));
    }
    return s2.precision = n2, s2.rounding = i, p(r, n2, i, true);
  };
  h.hyperbolicTangent = h.tanh = function() {
    var e, n2, i = this, t = i.constructor;
    return i.isFinite() ? i.isZero() ? new t(i) : (e = t.precision, n2 = t.rounding, t.precision = e + 7, t.rounding = 1, S(i.sinh(), i.cosh(), t.precision = e, t.rounding = n2)) : new t(i.s);
  };
  h.inverseCosine = h.acos = function() {
    var e, n2 = this, i = n2.constructor, t = n2.abs().cmp(1), r = i.precision, s2 = i.rounding;
    return t !== -1 ? t === 0 ? n2.isNeg() ? L(i, r, s2) : new i(0) : new i(NaN) : n2.isZero() ? L(i, r + 4, s2).times(0.5) : (i.precision = r + 6, i.rounding = 1, n2 = n2.asin(), e = L(i, r + 4, s2).times(0.5), i.precision = r, i.rounding = s2, e.minus(n2));
  };
  h.inverseHyperbolicCosine = h.acosh = function() {
    var e, n2, i = this, t = i.constructor;
    return i.lte(1) ? new t(i.eq(1) ? 0 : NaN) : i.isFinite() ? (e = t.precision, n2 = t.rounding, t.precision = e + Math.max(Math.abs(i.e), i.sd()) + 4, t.rounding = 1, w = false, i = i.times(i).minus(1).sqrt().plus(i), w = true, t.precision = e, t.rounding = n2, i.ln()) : new t(i);
  };
  h.inverseHyperbolicSine = h.asinh = function() {
    var e, n2, i = this, t = i.constructor;
    return !i.isFinite() || i.isZero() ? new t(i) : (e = t.precision, n2 = t.rounding, t.precision = e + 2 * Math.max(Math.abs(i.e), i.sd()) + 6, t.rounding = 1, w = false, i = i.times(i).plus(1).sqrt().plus(i), w = true, t.precision = e, t.rounding = n2, i.ln());
  };
  h.inverseHyperbolicTangent = h.atanh = function() {
    var e, n2, i, t, r = this, s2 = r.constructor;
    return r.isFinite() ? r.e >= 0 ? new s2(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : NaN) : (e = s2.precision, n2 = s2.rounding, t = r.sd(), Math.max(t, e) < 2 * -r.e - 1 ? p(new s2(r), e, n2, true) : (s2.precision = i = t - r.e, r = S(r.plus(1), new s2(1).minus(r), i + e, 1), s2.precision = e + 4, s2.rounding = 1, r = r.ln(), s2.precision = e, s2.rounding = n2, r.times(0.5))) : new s2(NaN);
  };
  h.inverseSine = h.asin = function() {
    var e, n2, i, t, r = this, s2 = r.constructor;
    return r.isZero() ? new s2(r) : (n2 = r.abs().cmp(1), i = s2.precision, t = s2.rounding, n2 !== -1 ? n2 === 0 ? (e = L(s2, i + 4, t).times(0.5), e.s = r.s, e) : new s2(NaN) : (s2.precision = i + 6, s2.rounding = 1, r = r.div(new s2(1).minus(r.times(r)).sqrt().plus(1)).atan(), s2.precision = i, s2.rounding = t, r.times(2)));
  };
  h.inverseTangent = h.atan = function() {
    var e, n2, i, t, r, s2, o, u, l, f = this, c = f.constructor, a = c.precision, d = c.rounding;
    if (f.isFinite()) {
      if (f.isZero()) return new c(f);
      if (f.abs().eq(1) && a + 4 <= ve) return o = L(c, a + 4, d).times(0.25), o.s = f.s, o;
    } else {
      if (!f.s) return new c(NaN);
      if (a + 4 <= ve) return o = L(c, a + 4, d).times(0.5), o.s = f.s, o;
    }
    for (c.precision = u = a + 10, c.rounding = 1, i = Math.min(28, u / m + 2 | 0), e = i; e; --e) f = f.div(f.times(f).plus(1).sqrt().plus(1));
    for (w = false, n2 = Math.ceil(u / m), t = 1, l = f.times(f), o = new c(f), r = f; e !== -1; ) if (r = r.times(l), s2 = o.minus(r.div(t += 2)), r = r.times(l), o = s2.plus(r.div(t += 2)), o.d[n2] !== void 0) for (e = n2; o.d[e] === s2.d[e] && e--; ) ;
    return i && (o = o.times(2 << i - 1)), w = true, p(o, c.precision = a, c.rounding = d, true);
  };
  h.isFinite = function() {
    return !!this.d;
  };
  h.isInteger = h.isInt = function() {
    return !!this.d && b(this.e / m) > this.d.length - 2;
  };
  h.isNaN = function() {
    return !this.s;
  };
  h.isNegative = h.isNeg = function() {
    return this.s < 0;
  };
  h.isPositive = h.isPos = function() {
    return this.s > 0;
  };
  h.isZero = function() {
    return !!this.d && this.d[0] === 0;
  };
  h.lessThan = h.lt = function(e) {
    return this.cmp(e) < 0;
  };
  h.lessThanOrEqualTo = h.lte = function(e) {
    return this.cmp(e) < 1;
  };
  h.logarithm = h.log = function(e) {
    var n2, i, t, r, s2, o, u, l, f = this, c = f.constructor, a = c.precision, d = c.rounding, g = 5;
    if (e == null) e = new c(10), n2 = true;
    else {
      if (e = new c(e), i = e.d, e.s < 0 || !i || !i[0] || e.eq(1)) return new c(NaN);
      n2 = e.eq(10);
    }
    if (i = f.d, f.s < 0 || !i || !i[0] || f.eq(1)) return new c(i && !i[0] ? -1 / 0 : f.s != 1 ? NaN : i ? 0 : 1 / 0);
    if (n2) if (i.length > 1) s2 = true;
    else {
      for (r = i[0]; r % 10 === 0; ) r /= 10;
      s2 = r !== 1;
    }
    if (w = false, u = a + g, o = B(f, u), t = n2 ? se(c, u + 10) : B(e, u), l = S(o, t, u, 1), x(l.d, r = a, d)) do
      if (u += 10, o = B(f, u), t = n2 ? se(c, u + 10) : B(e, u), l = S(o, t, u, 1), !s2) {
        +O(l.d).slice(r + 1, r + 15) + 1 == 1e14 && (l = p(l, a + 1, 0));
        break;
      }
    while (x(l.d, r += 10, d));
    return w = true, p(l, a, d);
  };
  h.minus = h.sub = function(e) {
    var n2, i, t, r, s2, o, u, l, f, c, a, d, g = this, v = g.constructor;
    if (e = new v(e), !g.d || !e.d) return !g.s || !e.s ? e = new v(NaN) : g.d ? e.s = -e.s : e = new v(e.d || g.s !== e.s ? g : NaN), e;
    if (g.s != e.s) return e.s = -e.s, g.plus(e);
    if (f = g.d, d = e.d, u = v.precision, l = v.rounding, !f[0] || !d[0]) {
      if (d[0]) e.s = -e.s;
      else if (f[0]) e = new v(g);
      else return new v(l === 3 ? -0 : 0);
      return w ? p(e, u, l) : e;
    }
    if (i = b(e.e / m), c = b(g.e / m), f = f.slice(), s2 = c - i, s2) {
      for (a = s2 < 0, a ? (n2 = f, s2 = -s2, o = d.length) : (n2 = d, i = c, o = f.length), t = Math.max(Math.ceil(u / m), o) + 2, s2 > t && (s2 = t, n2.length = 1), n2.reverse(), t = s2; t--; ) n2.push(0);
      n2.reverse();
    } else {
      for (t = f.length, o = d.length, a = t < o, a && (o = t), t = 0; t < o; t++) if (f[t] != d[t]) {
        a = f[t] < d[t];
        break;
      }
      s2 = 0;
    }
    for (a && (n2 = f, f = d, d = n2, e.s = -e.s), o = f.length, t = d.length - o; t > 0; --t) f[o++] = 0;
    for (t = d.length; t > s2; ) {
      if (f[--t] < d[t]) {
        for (r = t; r && f[--r] === 0; ) f[r] = D - 1;
        --f[r], f[t] += D;
      }
      f[t] -= d[t];
    }
    for (; f[--o] === 0; ) f.pop();
    for (; f[0] === 0; f.shift()) --i;
    return f[0] ? (e.d = f, e.e = ue(f, i), w ? p(e, u, l) : e) : new v(l === 3 ? -0 : 0);
  };
  h.modulo = h.mod = function(e) {
    var n2, i = this, t = i.constructor;
    return e = new t(e), !i.d || !e.s || e.d && !e.d[0] ? new t(NaN) : !e.d || i.d && !i.d[0] ? p(new t(i), t.precision, t.rounding) : (w = false, t.modulo == 9 ? (n2 = S(i, e.abs(), 0, 3, 1), n2.s *= e.s) : n2 = S(i, e, 0, t.modulo, 1), n2 = n2.times(e), w = true, i.minus(n2));
  };
  h.naturalExponential = h.exp = function() {
    return Ee(this);
  };
  h.naturalLogarithm = h.ln = function() {
    return B(this);
  };
  h.negated = h.neg = function() {
    var e = new this.constructor(this);
    return e.s = -e.s, p(e);
  };
  h.plus = h.add = function(e) {
    var n2, i, t, r, s2, o, u, l, f, c, a = this, d = a.constructor;
    if (e = new d(e), !a.d || !e.d) return !a.s || !e.s ? e = new d(NaN) : a.d || (e = new d(e.d || a.s === e.s ? a : NaN)), e;
    if (a.s != e.s) return e.s = -e.s, a.minus(e);
    if (f = a.d, c = e.d, u = d.precision, l = d.rounding, !f[0] || !c[0]) return c[0] || (e = new d(a)), w ? p(e, u, l) : e;
    if (s2 = b(a.e / m), t = b(e.e / m), f = f.slice(), r = s2 - t, r) {
      for (r < 0 ? (i = f, r = -r, o = c.length) : (i = c, t = s2, o = f.length), s2 = Math.ceil(u / m), o = s2 > o ? s2 + 1 : o + 1, r > o && (r = o, i.length = 1), i.reverse(); r--; ) i.push(0);
      i.reverse();
    }
    for (o = f.length, r = c.length, o - r < 0 && (r = o, i = c, c = f, f = i), n2 = 0; r; ) n2 = (f[--r] = f[r] + c[r] + n2) / D | 0, f[r] %= D;
    for (n2 && (f.unshift(n2), ++t), o = f.length; f[--o] == 0; ) f.pop();
    return e.d = f, e.e = ue(f, t), w ? p(e, u, l) : e;
  };
  h.precision = h.sd = function(e) {
    var n2, i = this;
    if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(V + e);
    return i.d ? (n2 = Ze(i.d), e && i.e + 1 > n2 && (n2 = i.e + 1)) : n2 = NaN, n2;
  };
  h.round = function() {
    var e = this, n2 = e.constructor;
    return p(new n2(e), e.e + 1, n2.rounding);
  };
  h.sine = h.sin = function() {
    var e, n2, i = this, t = i.constructor;
    return i.isFinite() ? i.isZero() ? new t(i) : (e = t.precision, n2 = t.rounding, t.precision = e + Math.max(i.e, i.sd()) + m, t.rounding = 1, i = un(t, $e(t, i)), t.precision = e, t.rounding = n2, p(Z > 2 ? i.neg() : i, e, n2, true)) : new t(NaN);
  };
  h.squareRoot = h.sqrt = function() {
    var e, n2, i, t, r, s2, o = this, u = o.d, l = o.e, f = o.s, c = o.constructor;
    if (f !== 1 || !u || !u[0]) return new c(!f || f < 0 && (!u || u[0]) ? NaN : u ? o : 1 / 0);
    for (w = false, f = Math.sqrt(+o), f == 0 || f == 1 / 0 ? (n2 = O(u), (n2.length + l) % 2 == 0 && (n2 += "0"), f = Math.sqrt(n2), l = b((l + 1) / 2) - (l < 0 || l % 2), f == 1 / 0 ? n2 = "5e" + l : (n2 = f.toExponential(), n2 = n2.slice(0, n2.indexOf("e") + 1) + l), t = new c(n2)) : t = new c(f.toString()), i = (l = c.precision) + 3; ; ) if (s2 = t, t = s2.plus(S(o, s2, i + 2, 1)).times(0.5), O(s2.d).slice(0, i) === (n2 = O(t.d)).slice(0, i)) if (n2 = n2.slice(i - 3, i + 1), n2 == "9999" || !r && n2 == "4999") {
      if (!r && (p(s2, l + 1, 0), s2.times(s2).eq(o))) {
        t = s2;
        break;
      }
      i += 4, r = 1;
    } else {
      (!+n2 || !+n2.slice(1) && n2.charAt(0) == "5") && (p(t, l + 1, 1), e = !t.times(t).eq(o));
      break;
    }
    return w = true, p(t, l, c.rounding, e);
  };
  h.tangent = h.tan = function() {
    var e, n2, i = this, t = i.constructor;
    return i.isFinite() ? i.isZero() ? new t(i) : (e = t.precision, n2 = t.rounding, t.precision = e + 10, t.rounding = 1, i = i.sin(), i.s = 1, i = S(i, new t(1).minus(i.times(i)).sqrt(), e + 10, 0), t.precision = e, t.rounding = n2, p(Z == 2 || Z == 4 ? i.neg() : i, e, n2, true)) : new t(NaN);
  };
  h.times = h.mul = function(e) {
    var n2, i, t, r, s2, o, u, l, f, c = this, a = c.constructor, d = c.d, g = (e = new a(e)).d;
    if (e.s *= c.s, !d || !d[0] || !g || !g[0]) return new a(!e.s || d && !d[0] && !g || g && !g[0] && !d ? NaN : !d || !g ? e.s / 0 : e.s * 0);
    for (i = b(c.e / m) + b(e.e / m), l = d.length, f = g.length, l < f && (s2 = d, d = g, g = s2, o = l, l = f, f = o), s2 = [], o = l + f, t = o; t--; ) s2.push(0);
    for (t = f; --t >= 0; ) {
      for (n2 = 0, r = l + t; r > t; ) u = s2[r] + g[t] * d[r - t - 1] + n2, s2[r--] = u % D | 0, n2 = u / D | 0;
      s2[r] = (s2[r] + n2) % D | 0;
    }
    for (; !s2[--o]; ) s2.pop();
    return n2 ? ++i : s2.shift(), e.d = s2, e.e = ue(s2, i), w ? p(e, a.precision, a.rounding) : e;
  };
  h.toBinary = function(e, n2) {
    return ke(this, 2, e, n2);
  };
  h.toDecimalPlaces = h.toDP = function(e, n2) {
    var i = this, t = i.constructor;
    return i = new t(i), e === void 0 ? i : (_(e, 0, $), n2 === void 0 ? n2 = t.rounding : _(n2, 0, 8), p(i, e + i.e + 1, n2));
  };
  h.toExponential = function(e, n2) {
    var i, t = this, r = t.constructor;
    return e === void 0 ? i = F(t, true) : (_(e, 0, $), n2 === void 0 ? n2 = r.rounding : _(n2, 0, 8), t = p(new r(t), e + 1, n2), i = F(t, true, e + 1)), t.isNeg() && !t.isZero() ? "-" + i : i;
  };
  h.toFixed = function(e, n2) {
    var i, t, r = this, s2 = r.constructor;
    return e === void 0 ? i = F(r) : (_(e, 0, $), n2 === void 0 ? n2 = s2.rounding : _(n2, 0, 8), t = p(new s2(r), e + r.e + 1, n2), i = F(t, false, e + t.e + 1)), r.isNeg() && !r.isZero() ? "-" + i : i;
  };
  h.toFraction = function(e) {
    var n2, i, t, r, s2, o, u, l, f, c, a, d, g = this, v = g.d, N = g.constructor;
    if (!v) return new N(g);
    if (f = i = new N(1), t = l = new N(0), n2 = new N(t), s2 = n2.e = Ze(v) - g.e - 1, o = s2 % m, n2.d[0] = C(10, o < 0 ? m + o : o), e == null) e = s2 > 0 ? n2 : f;
    else {
      if (u = new N(e), !u.isInt() || u.lt(f)) throw Error(V + u);
      e = u.gt(n2) ? s2 > 0 ? n2 : f : u;
    }
    for (w = false, u = new N(O(v)), c = N.precision, N.precision = s2 = v.length * m * 2; a = S(u, n2, 0, 1, 1), r = i.plus(a.times(t)), r.cmp(e) != 1; ) i = t, t = r, r = f, f = l.plus(a.times(r)), l = r, r = n2, n2 = u.minus(a.times(r)), u = r;
    return r = S(e.minus(i), t, 0, 1, 1), l = l.plus(r.times(f)), i = i.plus(r.times(t)), l.s = f.s = g.s, d = S(f, t, s2, 1).minus(g).abs().cmp(S(l, i, s2, 1).minus(g).abs()) < 1 ? [f, t] : [l, i], N.precision = c, w = true, d;
  };
  h.toHexadecimal = h.toHex = function(e, n2) {
    return ke(this, 16, e, n2);
  };
  h.toNearest = function(e, n2) {
    var i = this, t = i.constructor;
    if (i = new t(i), e == null) {
      if (!i.d) return i;
      e = new t(1), n2 = t.rounding;
    } else {
      if (e = new t(e), n2 === void 0 ? n2 = t.rounding : _(n2, 0, 8), !i.d) return e.s ? i : e;
      if (!e.d) return e.s && (e.s = i.s), e;
    }
    return e.d[0] ? (w = false, i = S(i, e, 0, n2, 1).times(e), w = true, p(i)) : (e.s = i.s, i = e), i;
  };
  h.toNumber = function() {
    return +this;
  };
  h.toOctal = function(e, n2) {
    return ke(this, 8, e, n2);
  };
  h.toPower = h.pow = function(e) {
    var n2, i, t, r, s2, o, u = this, l = u.constructor, f = +(e = new l(e));
    if (!u.d || !e.d || !u.d[0] || !e.d[0]) return new l(C(+u, f));
    if (u = new l(u), u.eq(1)) return u;
    if (t = l.precision, s2 = l.rounding, e.eq(1)) return p(u, t, s2);
    if (n2 = b(e.e / m), n2 >= e.d.length - 1 && (i = f < 0 ? -f : f) <= tn) return r = Ue(l, u, i, t), e.s < 0 ? new l(1).div(r) : p(r, t, s2);
    if (o = u.s, o < 0) {
      if (n2 < e.d.length - 1) return new l(NaN);
      if (e.d[n2] & 1 || (o = 1), u.e == 0 && u.d[0] == 1 && u.d.length == 1) return u.s = o, u;
    }
    return i = C(+u, f), n2 = i == 0 || !isFinite(i) ? b(f * (Math.log("0." + O(u.d)) / Math.LN10 + u.e + 1)) : new l(i + "").e, n2 > l.maxE + 1 || n2 < l.minE - 1 ? new l(n2 > 0 ? o / 0 : 0) : (w = false, l.rounding = u.s = 1, i = Math.min(12, (n2 + "").length), r = Ee(e.times(B(u, t + i)), t), r.d && (r = p(r, t + 5, 1), x(r.d, t, s2) && (n2 = t + 10, r = p(Ee(e.times(B(u, n2 + i)), n2), n2 + 5, 1), +O(r.d).slice(t + 1, t + 15) + 1 == 1e14 && (r = p(r, t + 1, 0)))), r.s = o, w = true, l.rounding = s2, p(r, t, s2));
  };
  h.toPrecision = function(e, n2) {
    var i, t = this, r = t.constructor;
    return e === void 0 ? i = F(t, t.e <= r.toExpNeg || t.e >= r.toExpPos) : (_(e, 1, $), n2 === void 0 ? n2 = r.rounding : _(n2, 0, 8), t = p(new r(t), e, n2), i = F(t, e <= t.e || t.e <= r.toExpNeg, e)), t.isNeg() && !t.isZero() ? "-" + i : i;
  };
  h.toSignificantDigits = h.toSD = function(e, n2) {
    var i = this, t = i.constructor;
    return e === void 0 ? (e = t.precision, n2 = t.rounding) : (_(e, 1, $), n2 === void 0 ? n2 = t.rounding : _(n2, 0, 8)), p(new t(i), e, n2);
  };
  h.toString = function() {
    var e = this, n2 = e.constructor, i = F(e, e.e <= n2.toExpNeg || e.e >= n2.toExpPos);
    return e.isNeg() && !e.isZero() ? "-" + i : i;
  };
  h.truncated = h.trunc = function() {
    return p(new this.constructor(this), this.e + 1, 1);
  };
  h.valueOf = h.toJSON = function() {
    var e = this, n2 = e.constructor, i = F(e, e.e <= n2.toExpNeg || e.e >= n2.toExpPos);
    return e.isNeg() ? "-" + i : i;
  };
  function O(e) {
    var n2, i, t, r = e.length - 1, s2 = "", o = e[0];
    if (r > 0) {
      for (s2 += o, n2 = 1; n2 < r; n2++) t = e[n2] + "", i = m - t.length, i && (s2 += U(i)), s2 += t;
      o = e[n2], t = o + "", i = m - t.length, i && (s2 += U(i));
    } else if (o === 0) return "0";
    for (; o % 10 === 0; ) o /= 10;
    return s2 + o;
  }
  function _(e, n2, i) {
    if (e !== ~~e || e < n2 || e > i) throw Error(V + e);
  }
  function x(e, n2, i, t) {
    var r, s2, o, u;
    for (s2 = e[0]; s2 >= 10; s2 /= 10) --n2;
    return --n2 < 0 ? (n2 += m, r = 0) : (r = Math.ceil((n2 + 1) / m), n2 %= m), s2 = C(10, m - n2), u = e[r] % s2 | 0, t == null ? n2 < 3 ? (n2 == 0 ? u = u / 100 | 0 : n2 == 1 && (u = u / 10 | 0), o = i < 4 && u == 99999 || i > 3 && u == 49999 || u == 5e4 || u == 0) : o = (i < 4 && u + 1 == s2 || i > 3 && u + 1 == s2 / 2) && (e[r + 1] / s2 / 100 | 0) == C(10, n2 - 2) - 1 || (u == s2 / 2 || u == 0) && (e[r + 1] / s2 / 100 | 0) == 0 : n2 < 4 ? (n2 == 0 ? u = u / 1e3 | 0 : n2 == 1 ? u = u / 100 | 0 : n2 == 2 && (u = u / 10 | 0), o = (t || i < 4) && u == 9999 || !t && i > 3 && u == 4999) : o = ((t || i < 4) && u + 1 == s2 || !t && i > 3 && u + 1 == s2 / 2) && (e[r + 1] / s2 / 1e3 | 0) == C(10, n2 - 3) - 1, o;
  }
  function ie(e, n2, i) {
    for (var t, r = [0], s2, o = 0, u = e.length; o < u; ) {
      for (s2 = r.length; s2--; ) r[s2] *= n2;
      for (r[0] += we.indexOf(e.charAt(o++)), t = 0; t < r.length; t++) r[t] > i - 1 && (r[t + 1] === void 0 && (r[t + 1] = 0), r[t + 1] += r[t] / i | 0, r[t] %= i);
    }
    return r.reverse();
  }
  function sn(e, n2) {
    var i, t, r;
    if (n2.isZero()) return n2;
    t = n2.d.length, t < 32 ? (i = Math.ceil(t / 3), r = (1 / fe(4, i)).toString()) : (i = 16, r = "2.3283064365386962890625e-10"), e.precision += i, n2 = j(e, 1, n2.times(r), new e(1));
    for (var s2 = i; s2--; ) {
      var o = n2.times(n2);
      n2 = o.times(o).minus(o).times(8).plus(1);
    }
    return e.precision -= i, n2;
  }
  var S = /* @__PURE__ */ (function() {
    function e(t, r, s2) {
      var o, u = 0, l = t.length;
      for (t = t.slice(); l--; ) o = t[l] * r + u, t[l] = o % s2 | 0, u = o / s2 | 0;
      return u && t.unshift(u), t;
    }
    function n2(t, r, s2, o) {
      var u, l;
      if (s2 != o) l = s2 > o ? 1 : -1;
      else for (u = l = 0; u < s2; u++) if (t[u] != r[u]) {
        l = t[u] > r[u] ? 1 : -1;
        break;
      }
      return l;
    }
    function i(t, r, s2, o) {
      for (var u = 0; s2--; ) t[s2] -= u, u = t[s2] < r[s2] ? 1 : 0, t[s2] = u * o + t[s2] - r[s2];
      for (; !t[0] && t.length > 1; ) t.shift();
    }
    return function(t, r, s2, o, u, l) {
      var f, c, a, d, g, v, N, A, M, q, E, P, Y, I, le, z, W, ce, T, y, ee = t.constructor, ae = t.s == r.s ? 1 : -1, R = t.d, k = r.d;
      if (!R || !R[0] || !k || !k[0]) return new ee(!t.s || !r.s || (R ? k && R[0] == k[0] : !k) ? NaN : R && R[0] == 0 || !k ? ae * 0 : ae / 0);
      for (l ? (g = 1, c = t.e - r.e) : (l = D, g = m, c = b(t.e / g) - b(r.e / g)), T = k.length, W = R.length, M = new ee(ae), q = M.d = [], a = 0; k[a] == (R[a] || 0); a++) ;
      if (k[a] > (R[a] || 0) && c--, s2 == null ? (I = s2 = ee.precision, o = ee.rounding) : u ? I = s2 + (t.e - r.e) + 1 : I = s2, I < 0) q.push(1), v = true;
      else {
        if (I = I / g + 2 | 0, a = 0, T == 1) {
          for (d = 0, k = k[0], I++; (a < W || d) && I--; a++) le = d * l + (R[a] || 0), q[a] = le / k | 0, d = le % k | 0;
          v = d || a < W;
        } else {
          for (d = l / (k[0] + 1) | 0, d > 1 && (k = e(k, d, l), R = e(R, d, l), T = k.length, W = R.length), z = T, E = R.slice(0, T), P = E.length; P < T; ) E[P++] = 0;
          y = k.slice(), y.unshift(0), ce = k[0], k[1] >= l / 2 && ++ce;
          do
            d = 0, f = n2(k, E, T, P), f < 0 ? (Y = E[0], T != P && (Y = Y * l + (E[1] || 0)), d = Y / ce | 0, d > 1 ? (d >= l && (d = l - 1), N = e(k, d, l), A = N.length, P = E.length, f = n2(N, E, A, P), f == 1 && (d--, i(N, T < A ? y : k, A, l))) : (d == 0 && (f = d = 1), N = k.slice()), A = N.length, A < P && N.unshift(0), i(E, N, P, l), f == -1 && (P = E.length, f = n2(k, E, T, P), f < 1 && (d++, i(E, T < P ? y : k, P, l))), P = E.length) : f === 0 && (d++, E = [0]), q[a++] = d, f && E[0] ? E[P++] = R[z] || 0 : (E = [R[z]], P = 1);
          while ((z++ < W || E[0] !== void 0) && I--);
          v = E[0] !== void 0;
        }
        q[0] || q.shift();
      }
      if (g == 1) M.e = c, Te = v;
      else {
        for (a = 1, d = q[0]; d >= 10; d /= 10) a++;
        M.e = a + c * g - 1, p(M, u ? s2 + M.e + 1 : s2, o, v);
      }
      return M;
    };
  })();
  function p(e, n2, i, t) {
    var r, s2, o, u, l, f, c, a, d, g = e.constructor;
    e: if (n2 != null) {
      if (a = e.d, !a) return e;
      for (r = 1, u = a[0]; u >= 10; u /= 10) r++;
      if (s2 = n2 - r, s2 < 0) s2 += m, o = n2, c = a[d = 0], l = c / C(10, r - o - 1) % 10 | 0;
      else if (d = Math.ceil((s2 + 1) / m), u = a.length, d >= u) if (t) {
        for (; u++ <= d; ) a.push(0);
        c = l = 0, r = 1, s2 %= m, o = s2 - m + 1;
      } else break e;
      else {
        for (c = u = a[d], r = 1; u >= 10; u /= 10) r++;
        s2 %= m, o = s2 - m + r, l = o < 0 ? 0 : c / C(10, r - o - 1) % 10 | 0;
      }
      if (t = t || n2 < 0 || a[d + 1] !== void 0 || (o < 0 ? c : c % C(10, r - o - 1)), f = i < 4 ? (l || t) && (i == 0 || i == (e.s < 0 ? 3 : 2)) : l > 5 || l == 5 && (i == 4 || t || i == 6 && (s2 > 0 ? o > 0 ? c / C(10, r - o) : 0 : a[d - 1]) % 10 & 1 || i == (e.s < 0 ? 8 : 7)), n2 < 1 || !a[0]) return a.length = 0, f ? (n2 -= e.e + 1, a[0] = C(10, (m - n2 % m) % m), e.e = -n2 || 0) : a[0] = e.e = 0, e;
      if (s2 == 0 ? (a.length = d, u = 1, d--) : (a.length = d + 1, u = C(10, m - s2), a[d] = o > 0 ? (c / C(10, r - o) % C(10, o) | 0) * u : 0), f) for (; ; ) if (d == 0) {
        for (s2 = 1, o = a[0]; o >= 10; o /= 10) s2++;
        for (o = a[0] += u, u = 1; o >= 10; o /= 10) u++;
        s2 != u && (e.e++, a[0] == D && (a[0] = 1));
        break;
      } else {
        if (a[d] += u, a[d] != D) break;
        a[d--] = 0, u = 1;
      }
      for (s2 = a.length; a[--s2] === 0; ) a.pop();
    }
    return w && (e.e > g.maxE ? (e.d = null, e.e = NaN) : e.e < g.minE && (e.e = 0, e.d = [0])), e;
  }
  function F(e, n2, i) {
    if (!e.isFinite()) return Ve(e);
    var t, r = e.e, s2 = O(e.d), o = s2.length;
    return n2 ? (i && (t = i - o) > 0 ? s2 = s2.charAt(0) + "." + s2.slice(1) + U(t) : o > 1 && (s2 = s2.charAt(0) + "." + s2.slice(1)), s2 = s2 + (e.e < 0 ? "e" : "e+") + e.e) : r < 0 ? (s2 = "0." + U(-r - 1) + s2, i && (t = i - o) > 0 && (s2 += U(t))) : r >= o ? (s2 += U(r + 1 - o), i && (t = i - r - 1) > 0 && (s2 = s2 + "." + U(t))) : ((t = r + 1) < o && (s2 = s2.slice(0, t) + "." + s2.slice(t)), i && (t = i - o) > 0 && (r + 1 === o && (s2 += "."), s2 += U(t))), s2;
  }
  function ue(e, n2) {
    var i = e[0];
    for (n2 *= m; i >= 10; i /= 10) n2++;
    return n2;
  }
  function se(e, n2, i) {
    if (n2 > rn) throw w = true, i && (e.precision = i), Error(Le);
    return p(new e(te), n2, 1, true);
  }
  function L(e, n2, i) {
    if (n2 > ve) throw Error(Le);
    return p(new e(re), n2, i, true);
  }
  function Ze(e) {
    var n2 = e.length - 1, i = n2 * m + 1;
    if (n2 = e[n2], n2) {
      for (; n2 % 10 == 0; n2 /= 10) i--;
      for (n2 = e[0]; n2 >= 10; n2 /= 10) i++;
    }
    return i;
  }
  function U(e) {
    for (var n2 = ""; e--; ) n2 += "0";
    return n2;
  }
  function Ue(e, n2, i, t) {
    var r, s2 = new e(1), o = Math.ceil(t / m + 4);
    for (w = false; ; ) {
      if (i % 2 && (s2 = s2.times(n2), _e(s2.d, o) && (r = true)), i = b(i / 2), i === 0) {
        i = s2.d.length - 1, r && s2.d[i] === 0 && ++s2.d[i];
        break;
      }
      n2 = n2.times(n2), _e(n2.d, o);
    }
    return w = true, s2;
  }
  function Ae(e) {
    return e.d[e.d.length - 1] & 1;
  }
  function Be(e, n2, i) {
    for (var t, r = new e(n2[0]), s2 = 0; ++s2 < n2.length; ) if (t = new e(n2[s2]), t.s) r[i](t) && (r = t);
    else {
      r = t;
      break;
    }
    return r;
  }
  function Ee(e, n2) {
    var i, t, r, s2, o, u, l, f = 0, c = 0, a = 0, d = e.constructor, g = d.rounding, v = d.precision;
    if (!e.d || !e.d[0] || e.e > 17) return new d(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
    for (n2 == null ? (w = false, l = v) : l = n2, u = new d(0.03125); e.e > -2; ) e = e.times(u), a += 5;
    for (t = Math.log(C(2, a)) / Math.LN10 * 2 + 5 | 0, l += t, i = s2 = o = new d(1), d.precision = l; ; ) {
      if (s2 = p(s2.times(e), l, 1), i = i.times(++c), u = o.plus(S(s2, i, l, 1)), O(u.d).slice(0, l) === O(o.d).slice(0, l)) {
        for (r = a; r--; ) o = p(o.times(o), l, 1);
        if (n2 == null) if (f < 3 && x(o.d, l - t, g, f)) d.precision = l += 10, i = s2 = u = new d(1), c = 0, f++;
        else return p(o, d.precision = v, g, w = true);
        else return d.precision = v, o;
      }
      o = u;
    }
  }
  function B(e, n2) {
    var i, t, r, s2, o, u, l, f, c, a, d, g = 1, v = 10, N = e, A = N.d, M = N.constructor, q = M.rounding, E = M.precision;
    if (N.s < 0 || !A || !A[0] || !N.e && A[0] == 1 && A.length == 1) return new M(A && !A[0] ? -1 / 0 : N.s != 1 ? NaN : A ? 0 : N);
    if (n2 == null ? (w = false, c = E) : c = n2, M.precision = c += v, i = O(A), t = i.charAt(0), Math.abs(s2 = N.e) < 15e14) {
      for (; t < 7 && t != 1 || t == 1 && i.charAt(1) > 3; ) N = N.times(e), i = O(N.d), t = i.charAt(0), g++;
      s2 = N.e, t > 1 ? (N = new M("0." + i), s2++) : N = new M(t + "." + i.slice(1));
    } else return f = se(M, c + 2, E).times(s2 + ""), N = B(new M(t + "." + i.slice(1)), c - v).plus(f), M.precision = E, n2 == null ? p(N, E, q, w = true) : N;
    for (a = N, l = o = N = S(N.minus(1), N.plus(1), c, 1), d = p(N.times(N), c, 1), r = 3; ; ) {
      if (o = p(o.times(d), c, 1), f = l.plus(S(o, new M(r), c, 1)), O(f.d).slice(0, c) === O(l.d).slice(0, c)) if (l = l.times(2), s2 !== 0 && (l = l.plus(se(M, c + 2, E).times(s2 + ""))), l = S(l, new M(g), c, 1), n2 == null) if (x(l.d, c - v, q, u)) M.precision = c += v, f = o = N = S(a.minus(1), a.plus(1), c, 1), d = p(N.times(N), c, 1), r = u = 1;
      else return p(l, M.precision = E, q, w = true);
      else return M.precision = E, l;
      l = f, r += 2;
    }
  }
  function Ve(e) {
    return String(e.s * e.s / 0);
  }
  function Se(e, n2) {
    var i, t, r;
    for ((i = n2.indexOf(".")) > -1 && (n2 = n2.replace(".", "")), (t = n2.search(/e/i)) > 0 ? (i < 0 && (i = t), i += +n2.slice(t + 1), n2 = n2.substring(0, t)) : i < 0 && (i = n2.length), t = 0; n2.charCodeAt(t) === 48; t++) ;
    for (r = n2.length; n2.charCodeAt(r - 1) === 48; --r) ;
    if (n2 = n2.slice(t, r), n2) {
      if (r -= t, e.e = i = i - t - 1, e.d = [], t = (i + 1) % m, i < 0 && (t += m), t < r) {
        for (t && e.d.push(+n2.slice(0, t)), r -= m; t < r; ) e.d.push(+n2.slice(t, t += m));
        n2 = n2.slice(t), t = m - n2.length;
      } else t -= r;
      for (; t--; ) n2 += "0";
      e.d.push(+n2), w && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
    } else e.e = 0, e.d = [0];
    return e;
  }
  function on(e, n2) {
    var i, t, r, s2, o, u, l, f, c;
    if (n2.indexOf("_") > -1) {
      if (n2 = n2.replace(/(\d)_(?=\d)/g, "$1"), Ie.test(n2)) return Se(e, n2);
    } else if (n2 === "Infinity" || n2 === "NaN") return +n2 || (e.s = NaN), e.e = NaN, e.d = null, e;
    if (en.test(n2)) i = 16, n2 = n2.toLowerCase();
    else if (ye.test(n2)) i = 2;
    else if (nn.test(n2)) i = 8;
    else throw Error(V + n2);
    for (s2 = n2.search(/p/i), s2 > 0 ? (l = +n2.slice(s2 + 1), n2 = n2.substring(2, s2)) : n2 = n2.slice(2), s2 = n2.indexOf("."), o = s2 >= 0, t = e.constructor, o && (n2 = n2.replace(".", ""), u = n2.length, s2 = u - s2, r = Ue(t, new t(i), s2, s2 * 2)), f = ie(n2, i, D), c = f.length - 1, s2 = c; f[s2] === 0; --s2) f.pop();
    return s2 < 0 ? new t(e.s * 0) : (e.e = ue(f, c), e.d = f, w = false, o && (e = S(e, r, u * 4)), l && (e = e.times(Math.abs(l) < 54 ? C(2, l) : Q.pow(2, l))), w = true, e);
  }
  function un(e, n2) {
    var i, t = n2.d.length;
    if (t < 3) return n2.isZero() ? n2 : j(e, 2, n2, n2);
    i = 1.4 * Math.sqrt(t), i = i > 16 ? 16 : i | 0, n2 = n2.times(1 / fe(5, i)), n2 = j(e, 2, n2, n2);
    for (var r, s2 = new e(5), o = new e(16), u = new e(20); i--; ) r = n2.times(n2), n2 = n2.times(s2.plus(r.times(o.times(r).minus(u))));
    return n2;
  }
  function j(e, n2, i, t, r) {
    var s2, o, u, l, f = 1, c = e.precision, a = Math.ceil(c / m);
    for (w = false, l = i.times(i), u = new e(t); ; ) {
      if (o = S(u.times(l), new e(n2++ * n2++), c, 1), u = r ? t.plus(o) : t.minus(o), t = S(o.times(l), new e(n2++ * n2++), c, 1), o = u.plus(t), o.d[a] !== void 0) {
        for (s2 = a; o.d[s2] === u.d[s2] && s2--; ) ;
        if (s2 == -1) break;
      }
      s2 = u, u = t, t = o, o = s2, f++;
    }
    return w = true, o.d.length = a + 1, o;
  }
  function fe(e, n2) {
    for (var i = e; --n2; ) i *= e;
    return i;
  }
  function $e(e, n2) {
    var i, t = n2.s < 0, r = L(e, e.precision, 1), s2 = r.times(0.5);
    if (n2 = n2.abs(), n2.lte(s2)) return Z = t ? 4 : 1, n2;
    if (i = n2.divToInt(r), i.isZero()) Z = t ? 3 : 2;
    else {
      if (n2 = n2.minus(i.times(r)), n2.lte(s2)) return Z = Ae(i) ? t ? 2 : 3 : t ? 4 : 1, n2;
      Z = Ae(i) ? t ? 1 : 4 : t ? 3 : 2;
    }
    return n2.minus(r).abs();
  }
  function ke(e, n2, i, t) {
    var r, s2, o, u, l, f, c, a, d, g = e.constructor, v = i !== void 0;
    if (v ? (_(i, 1, $), t === void 0 ? t = g.rounding : _(t, 0, 8)) : (i = g.precision, t = g.rounding), !e.isFinite()) c = Ve(e);
    else {
      for (c = F(e), o = c.indexOf("."), v ? (r = 2, n2 == 16 ? i = i * 4 - 3 : n2 == 8 && (i = i * 3 - 2)) : r = n2, o >= 0 && (c = c.replace(".", ""), d = new g(1), d.e = c.length - o, d.d = ie(F(d), 10, r), d.e = d.d.length), a = ie(c, 10, r), s2 = l = a.length; a[--l] == 0; ) a.pop();
      if (!a[0]) c = v ? "0p+0" : "0";
      else {
        if (o < 0 ? s2-- : (e = new g(e), e.d = a, e.e = s2, e = S(e, d, i, t, 0, r), a = e.d, s2 = e.e, f = Te), o = a[i], u = r / 2, f = f || a[i + 1] !== void 0, f = t < 4 ? (o !== void 0 || f) && (t === 0 || t === (e.s < 0 ? 3 : 2)) : o > u || o === u && (t === 4 || f || t === 6 && a[i - 1] & 1 || t === (e.s < 0 ? 8 : 7)), a.length = i, f) for (; ++a[--i] > r - 1; ) a[i] = 0, i || (++s2, a.unshift(1));
        for (l = a.length; !a[l - 1]; --l) ;
        for (o = 0, c = ""; o < l; o++) c += we.charAt(a[o]);
        if (v) {
          if (l > 1) if (n2 == 16 || n2 == 8) {
            for (o = n2 == 16 ? 4 : 3, --l; l % o; l++) c += "0";
            for (a = ie(c, r, n2), l = a.length; !a[l - 1]; --l) ;
            for (o = 1, c = "1."; o < l; o++) c += we.charAt(a[o]);
          } else c = c.charAt(0) + "." + c.slice(1);
          c = c + (s2 < 0 ? "p" : "p+") + s2;
        } else if (s2 < 0) {
          for (; ++s2; ) c = "0" + c;
          c = "0." + c;
        } else if (++s2 > l) for (s2 -= l; s2--; ) c += "0";
        else s2 < l && (c = c.slice(0, s2) + "." + c.slice(s2));
      }
      c = (n2 == 16 ? "0x" : n2 == 2 ? "0b" : n2 == 8 ? "0o" : "") + c;
    }
    return e.s < 0 ? "-" + c : c;
  }
  function _e(e, n2) {
    if (e.length > n2) return e.length = n2, true;
  }
  function fn(e) {
    return new this(e).abs();
  }
  function ln(e) {
    return new this(e).acos();
  }
  function cn(e) {
    return new this(e).acosh();
  }
  function an(e, n2) {
    return new this(e).plus(n2);
  }
  function dn(e) {
    return new this(e).asin();
  }
  function hn(e) {
    return new this(e).asinh();
  }
  function pn(e) {
    return new this(e).atan();
  }
  function gn(e) {
    return new this(e).atanh();
  }
  function mn(e, n2) {
    e = new this(e), n2 = new this(n2);
    var i, t = this.precision, r = this.rounding, s2 = t + 4;
    return !e.s || !n2.s ? i = new this(NaN) : !e.d && !n2.d ? (i = L(this, s2, 1).times(n2.s > 0 ? 0.25 : 0.75), i.s = e.s) : !n2.d || e.isZero() ? (i = n2.s < 0 ? L(this, t, r) : new this(0), i.s = e.s) : !e.d || n2.isZero() ? (i = L(this, s2, 1).times(0.5), i.s = e.s) : n2.s < 0 ? (this.precision = s2, this.rounding = 1, i = this.atan(S(e, n2, s2, 1)), n2 = L(this, s2, 1), this.precision = t, this.rounding = r, i = e.s < 0 ? i.minus(n2) : i.plus(n2)) : i = this.atan(S(e, n2, s2, 1)), i;
  }
  function wn(e) {
    return new this(e).cbrt();
  }
  function Nn(e) {
    return p(e = new this(e), e.e + 1, 2);
  }
  function vn(e, n2, i) {
    return new this(e).clamp(n2, i);
  }
  function En(e) {
    if (!e || typeof e != "object") throw Error(oe + "Object expected");
    var n2, i, t, r = e.defaults === true, s2 = ["precision", 1, $, "rounding", 0, 8, "toExpNeg", -H2, 0, "toExpPos", 0, H2, "maxE", 0, H2, "minE", -H2, 0, "modulo", 0, 9];
    for (n2 = 0; n2 < s2.length; n2 += 3) if (i = s2[n2], r && (this[i] = Ne[i]), (t = e[i]) !== void 0) if (b(t) === t && t >= s2[n2 + 1] && t <= s2[n2 + 2]) this[i] = t;
    else throw Error(V + i + ": " + t);
    if (i = "crypto", r && (this[i] = Ne[i]), (t = e[i]) !== void 0) if (t === true || t === false || t === 0 || t === 1) if (t) if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[i] = true;
    else throw Error(De);
    else this[i] = false;
    else throw Error(V + i + ": " + t);
    return this;
  }
  function Sn(e) {
    return new this(e).cos();
  }
  function kn(e) {
    return new this(e).cosh();
  }
  function He(e) {
    var n2, i, t;
    function r(s2) {
      var o, u, l, f = this;
      if (!(f instanceof r)) return new r(s2);
      if (f.constructor = r, qe(s2)) {
        f.s = s2.s, w ? !s2.d || s2.e > r.maxE ? (f.e = NaN, f.d = null) : s2.e < r.minE ? (f.e = 0, f.d = [0]) : (f.e = s2.e, f.d = s2.d.slice()) : (f.e = s2.e, f.d = s2.d ? s2.d.slice() : s2.d);
        return;
      }
      if (l = typeof s2, l === "number") {
        if (s2 === 0) {
          f.s = 1 / s2 < 0 ? -1 : 1, f.e = 0, f.d = [0];
          return;
        }
        if (s2 < 0 ? (s2 = -s2, f.s = -1) : f.s = 1, s2 === ~~s2 && s2 < 1e7) {
          for (o = 0, u = s2; u >= 10; u /= 10) o++;
          w ? o > r.maxE ? (f.e = NaN, f.d = null) : o < r.minE ? (f.e = 0, f.d = [0]) : (f.e = o, f.d = [s2]) : (f.e = o, f.d = [s2]);
          return;
        } else if (s2 * 0 !== 0) {
          s2 || (f.s = NaN), f.e = NaN, f.d = null;
          return;
        }
        return Se(f, s2.toString());
      } else if (l !== "string") throw Error(V + s2);
      return (u = s2.charCodeAt(0)) === 45 ? (s2 = s2.slice(1), f.s = -1) : (u === 43 && (s2 = s2.slice(1)), f.s = 1), Ie.test(s2) ? Se(f, s2) : on(f, s2);
    }
    if (r.prototype = h, r.ROUND_UP = 0, r.ROUND_DOWN = 1, r.ROUND_CEIL = 2, r.ROUND_FLOOR = 3, r.ROUND_HALF_UP = 4, r.ROUND_HALF_DOWN = 5, r.ROUND_HALF_EVEN = 6, r.ROUND_HALF_CEIL = 7, r.ROUND_HALF_FLOOR = 8, r.EUCLID = 9, r.config = r.set = En, r.clone = He, r.isDecimal = qe, r.abs = fn, r.acos = ln, r.acosh = cn, r.add = an, r.asin = dn, r.asinh = hn, r.atan = pn, r.atanh = gn, r.atan2 = mn, r.cbrt = wn, r.ceil = Nn, r.clamp = vn, r.cos = Sn, r.cosh = kn, r.div = Mn, r.exp = Cn, r.floor = On, r.hypot = Pn, r.ln = Rn, r.log = bn, r.log10 = _n, r.log2 = An, r.max = qn, r.min = Tn, r.mod = Ln, r.mul = Dn, r.pow = Fn, r.random = In, r.round = Zn, r.sign = Un, r.sin = Bn, r.sinh = Vn, r.sqrt = $n, r.sub = Hn, r.sum = jn, r.tan = Wn, r.tanh = Gn, r.trunc = Jn, e === void 0 && (e = {}), e && e.defaults !== true) for (t = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], n2 = 0; n2 < t.length; ) e.hasOwnProperty(i = t[n2++]) || (e[i] = this[i]);
    return r.config(e), r;
  }
  function Mn(e, n2) {
    return new this(e).div(n2);
  }
  function Cn(e) {
    return new this(e).exp();
  }
  function On(e) {
    return p(e = new this(e), e.e + 1, 3);
  }
  function Pn() {
    var e, n2, i = new this(0);
    for (w = false, e = 0; e < arguments.length; ) if (n2 = new this(arguments[e++]), n2.d) i.d && (i = i.plus(n2.times(n2)));
    else {
      if (n2.s) return w = true, new this(1 / 0);
      i = n2;
    }
    return w = true, i.sqrt();
  }
  function qe(e) {
    return e instanceof Q || e && e.toStringTag === Fe || false;
  }
  function Rn(e) {
    return new this(e).ln();
  }
  function bn(e, n2) {
    return new this(e).log(n2);
  }
  function An(e) {
    return new this(e).log(2);
  }
  function _n(e) {
    return new this(e).log(10);
  }
  function qn() {
    return Be(this, arguments, "lt");
  }
  function Tn() {
    return Be(this, arguments, "gt");
  }
  function Ln(e, n2) {
    return new this(e).mod(n2);
  }
  function Dn(e, n2) {
    return new this(e).mul(n2);
  }
  function Fn(e, n2) {
    return new this(e).pow(n2);
  }
  function In(e) {
    var n2, i, t, r, s2 = 0, o = new this(1), u = [];
    if (e === void 0 ? e = this.precision : _(e, 1, $), t = Math.ceil(e / m), this.crypto) if (crypto.getRandomValues) for (n2 = crypto.getRandomValues(new Uint32Array(t)); s2 < t; ) r = n2[s2], r >= 429e7 ? n2[s2] = crypto.getRandomValues(new Uint32Array(1))[0] : u[s2++] = r % 1e7;
    else if (crypto.randomBytes) {
      for (n2 = crypto.randomBytes(t *= 4); s2 < t; ) r = n2[s2] + (n2[s2 + 1] << 8) + (n2[s2 + 2] << 16) + ((n2[s2 + 3] & 127) << 24), r >= 214e7 ? crypto.randomBytes(4).copy(n2, s2) : (u.push(r % 1e7), s2 += 4);
      s2 = t / 4;
    } else throw Error(De);
    else for (; s2 < t; ) u[s2++] = Math.random() * 1e7 | 0;
    for (t = u[--s2], e %= m, t && e && (r = C(10, m - e), u[s2] = (t / r | 0) * r); u[s2] === 0; s2--) u.pop();
    if (s2 < 0) i = 0, u = [0];
    else {
      for (i = -1; u[0] === 0; i -= m) u.shift();
      for (t = 1, r = u[0]; r >= 10; r /= 10) t++;
      t < m && (i -= m - t);
    }
    return o.e = i, o.d = u, o;
  }
  function Zn(e) {
    return p(e = new this(e), e.e + 1, this.rounding);
  }
  function Un(e) {
    return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
  }
  function Bn(e) {
    return new this(e).sin();
  }
  function Vn(e) {
    return new this(e).sinh();
  }
  function $n(e) {
    return new this(e).sqrt();
  }
  function Hn(e, n2) {
    return new this(e).sub(n2);
  }
  function jn() {
    var e = 0, n2 = arguments, i = new this(n2[e]);
    for (w = false; i.s && ++e < n2.length; ) i = i.plus(n2[e]);
    return w = true, p(i, this.precision, this.rounding);
  }
  function Wn(e) {
    return new this(e).tan();
  }
  function Gn(e) {
    return new this(e).tanh();
  }
  function Jn(e) {
    return p(e = new this(e), e.e + 1, 1);
  }
  h[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = h.toString;
  h[Symbol.toStringTag] = "Decimal";
  var Q = h.constructor = He(Ne);
  te = new Q(te);
  re = new Q(re);
  var je = Q;
} });
init_define_process_env();
init_define_process_env();
var external_exports = {};
__export(external_exports, { BRAND: () => BRAND, DIRTY: () => DIRTY, EMPTY_PATH: () => EMPTY_PATH, INVALID: () => INVALID, NEVER: () => NEVER, OK: () => OK, ParseStatus: () => ParseStatus, Schema: () => ZodType, ZodAny: () => ZodAny, ZodArray: () => ZodArray, ZodBigInt: () => ZodBigInt, ZodBoolean: () => ZodBoolean, ZodBranded: () => ZodBranded, ZodCatch: () => ZodCatch, ZodDate: () => ZodDate, ZodDefault: () => ZodDefault, ZodDiscriminatedUnion: () => ZodDiscriminatedUnion, ZodEffects: () => ZodEffects, ZodEnum: () => ZodEnum, ZodError: () => ZodError, ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind, ZodFunction: () => ZodFunction, ZodIntersection: () => ZodIntersection, ZodIssueCode: () => ZodIssueCode, ZodLazy: () => ZodLazy, ZodLiteral: () => ZodLiteral, ZodMap: () => ZodMap, ZodNaN: () => ZodNaN, ZodNativeEnum: () => ZodNativeEnum, ZodNever: () => ZodNever, ZodNull: () => ZodNull, ZodNullable: () => ZodNullable, ZodNumber: () => ZodNumber, ZodObject: () => ZodObject, ZodOptional: () => ZodOptional, ZodParsedType: () => ZodParsedType, ZodPipeline: () => ZodPipeline, ZodPromise: () => ZodPromise, ZodReadonly: () => ZodReadonly, ZodRecord: () => ZodRecord, ZodSchema: () => ZodType, ZodSet: () => ZodSet, ZodString: () => ZodString, ZodSymbol: () => ZodSymbol, ZodTransformer: () => ZodEffects, ZodTuple: () => ZodTuple, ZodType: () => ZodType, ZodUndefined: () => ZodUndefined, ZodUnion: () => ZodUnion, ZodUnknown: () => ZodUnknown, ZodVoid: () => ZodVoid, addIssueToContext: () => addIssueToContext, any: () => anyType, array: () => arrayType, bigint: () => bigIntType, boolean: () => booleanType, coerce: () => coerce, custom: () => custom, date: () => dateType, datetimeRegex: () => datetimeRegex, defaultErrorMap: () => en_default, discriminatedUnion: () => discriminatedUnionType, effect: () => effectsType, enum: () => enumType, function: () => functionType, getErrorMap: () => getErrorMap, getParsedType: () => getParsedType, instanceof: () => instanceOfType, intersection: () => intersectionType, isAborted: () => isAborted, isAsync: () => isAsync, isDirty: () => isDirty, isValid: () => isValid, late: () => late, lazy: () => lazyType, literal: () => literalType, makeIssue: () => makeIssue, map: () => mapType, nan: () => nanType, nativeEnum: () => nativeEnumType, never: () => neverType, null: () => nullType, nullable: () => nullableType, number: () => numberType, object: () => objectType, objectUtil: () => objectUtil, oboolean: () => oboolean, onumber: () => onumber, optional: () => optionalType, ostring: () => ostring, pipeline: () => pipelineType, preprocess: () => preprocessType, promise: () => promiseType, quotelessJson: () => quotelessJson, record: () => recordType, set: () => setType, setErrorMap: () => setErrorMap, strictObject: () => strictObjectType, string: () => stringType, symbol: () => symbolType, transformer: () => effectsType, tuple: () => tupleType, undefined: () => undefinedType, union: () => unionType, unknown: () => unknownType, util: () => util, void: () => voidType });
init_define_process_env();
init_define_process_env();
init_define_process_env();
init_define_process_env();
init_define_process_env();
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj2 = {};
    for (const item of items) {
      obj2[item] = item;
    }
    return obj2;
  };
  util2.getValidEnumValues = (obj2) => {
    const validKeys = util2.objectKeys(obj2).filter((k) => typeof obj2[obj2[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj2[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj2) => {
    return util2.objectKeys(obj2).map(function(e) {
      return obj2[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj2) => Object.keys(obj2) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item)) return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return { ...first, ...second };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};
var ZodIssueCode = util.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
var quotelessJson = (obj2) => {
  const json2 = JSON.stringify(obj2, null, 2);
  return json2.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array") message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string") message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number") message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint") message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date") message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array") message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string") message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number") message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint") message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date") message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var en_default = errorMap;
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}
init_define_process_env();
var makeIssue = (params) => {
  const { data, path, errorMaps, issueData } = params;
  const fullPath = [...path, ...issueData.path || []];
  const fullIssue = { ...issueData, path: fullPath };
  if (issueData.message !== void 0) {
    return { ...issueData, path: fullPath, message: issueData.message };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return { ...issueData, path: fullPath, message: errorMessage };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({ issueData, data: ctx.data, path: ctx.path, errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, overrideMap, overrideMap === en_default ? void 0 : en_default].filter((x) => !!x) });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid") this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted") this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s2 of results) {
      if (s2.status === "aborted") return INVALID;
      if (s2.status === "dirty") status.dirty();
      arrayValue.push(s2.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({ key, value });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted") return INVALID;
      if (value.status === "aborted") return INVALID;
      if (key.status === "dirty") status.dirty();
      if (value.status === "dirty") status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({ status: "aborted" });
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;
init_define_process_env();
init_define_process_env();
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message?.message;
})(errorUtil || (errorUtil = {}));
var ParseInputLazyPath = class {
  constructor(parent, value, path, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return { success: false, get error() {
      if (this._error) return this._error;
      const error = new ZodError(ctx.common.issues);
      this._error = error;
      return this._error;
    } };
  }
};
function processCreateParams(params) {
  if (!params) return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2) return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type") return { message: ctx.defaultError };
    return { message: message ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || { common: input.parent.common, data: input.data, parsedType: getParsedType(input.data), schemaErrorMap: this._def.errorMap, path: input.path, parent: input.parent };
  }
  _processInputParams(input) {
    return { status: new ParseStatus(), ctx: { common: input.parent.common, data: input.data, parsedType: getParsedType(input.data), schemaErrorMap: this._def.errorMap, path: input.path, parent: input.parent } };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success) return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = { common: { issues: [], async: params?.async ?? false, contextualErrorMap: params?.errorMap }, path: params?.path || [], schemaErrorMap: this._def.errorMap, parent: null, data, parsedType: getParsedType(data) };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = { common: { issues: [], async: !!this["~standard"].async }, path: [], schemaErrorMap: this._def.errorMap, parent: null, data, parsedType: getParsedType(data) };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? { value: result.value } : { issues: ctx.common.issues };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = { issues: [], async: true };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? { value: result.value } : { issues: ctx.common.issues });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success) return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = { common: { issues: [], contextualErrorMap: params?.errorMap, async: true }, path: params?.path || [], schemaErrorMap: this._def.errorMap, parent: null, data, parsedType: getParsedType(data) };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({ code: ZodIssueCode.custom, ...getIssueProperties(val) });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({ schema: this, typeName: ZodFirstPartyTypeKind.ZodEffects, effect: { type: "refinement", refinement } });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = { version: 1, vendor: "zod", validate: (data) => this["~validate"](data) };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({ ...processCreateParams(this._def), schema: this, typeName: ZodFirstPartyTypeKind.ZodEffects, effect: { type: "transform", transform } });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({ ...processCreateParams(this._def), innerType: this, defaultValue: defaultValueFunc, typeName: ZodFirstPartyTypeKind.ZodDefault });
  }
  brand() {
    return new ZodBranded({ typeName: ZodFirstPartyTypeKind.ZodBranded, type: this, ...processCreateParams(this._def) });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({ ...processCreateParams(this._def), innerType: this, catchValue: catchValueFunc, typeName: ZodFirstPartyTypeKind.ZodCatch });
  }
  describe(description) {
    const This = this.constructor;
    return new This({ ...this._def, description });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset) opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt)) return false;
  try {
    const [header] = jwt.split(".");
    if (!header) return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null) return false;
    if ("typ" in decoded && decoded?.typ !== "JWT") return false;
    if (!decoded.alg) return false;
    if (alg && decoded.alg !== alg) return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.string, received: ctx2.parsedType });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.too_small, minimum: check.value, type: "string", inclusive: true, exact: false, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.too_big, maximum: check.value, type: "string", inclusive: true, exact: false, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, { code: ZodIssueCode.too_big, maximum: check.value, type: "string", inclusive: true, exact: true, message: check.message });
          } else if (tooSmall) {
            addIssueToContext(ctx, { code: ZodIssueCode.too_small, minimum: check.value, type: "string", inclusive: true, exact: true, message: check.message });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "email", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "emoji", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "uuid", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "nanoid", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "cuid", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "cuid2", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "ulid", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "url", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "regex", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.invalid_string, validation: { includes: check.value, position: check.position }, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.invalid_string, validation: { startsWith: check.value }, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.invalid_string, validation: { endsWith: check.value }, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.invalid_string, validation: "datetime", message: check.message });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.invalid_string, validation: "date", message: check.message });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.invalid_string, validation: "time", message: check.message });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "duration", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "ip", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "jwt", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "cidr", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "base64", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { validation: "base64url", code: ZodIssueCode.invalid_string, message: check.message });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), { validation, code: ZodIssueCode.invalid_string, ...errorUtil.errToObj(message) });
  }
  _addCheck(check) {
    return new _ZodString({ ...this._def, checks: [...this._def.checks, check] });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({ kind: "base64url", ...errorUtil.errToObj(message) });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({ kind: "datetime", precision: null, offset: false, local: false, message: options });
    }
    return this._addCheck({ kind: "datetime", precision: typeof options?.precision === "undefined" ? null : options?.precision, offset: options?.offset ?? false, local: options?.local ?? false, ...errorUtil.errToObj(options?.message) });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({ kind: "time", precision: null, message: options });
    }
    return this._addCheck({ kind: "time", precision: typeof options?.precision === "undefined" ? null : options?.precision, ...errorUtil.errToObj(options?.message) });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({ kind: "regex", regex, ...errorUtil.errToObj(message) });
  }
  includes(value, options) {
    return this._addCheck({ kind: "includes", value, position: options?.position, ...errorUtil.errToObj(options?.message) });
  }
  startsWith(value, message) {
    return this._addCheck({ kind: "startsWith", value, ...errorUtil.errToObj(message) });
  }
  endsWith(value, message) {
    return this._addCheck({ kind: "endsWith", value, ...errorUtil.errToObj(message) });
  }
  min(minLength, message) {
    return this._addCheck({ kind: "min", value: minLength, ...errorUtil.errToObj(message) });
  }
  max(maxLength, message) {
    return this._addCheck({ kind: "max", value: maxLength, ...errorUtil.errToObj(message) });
  }
  length(len, message) {
    return this._addCheck({ kind: "length", value: len, ...errorUtil.errToObj(message) });
  }
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({ ...this._def, checks: [...this._def.checks, { kind: "trim" }] });
  }
  toLowerCase() {
    return new _ZodString({ ...this._def, checks: [...this._def.checks, { kind: "toLowerCase" }] });
  }
  toUpperCase() {
    return new _ZodString({ ...this._def, checks: [...this._def.checks, { kind: "toUpperCase" }] });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  return new ZodString({ checks: [], typeName: ZodFirstPartyTypeKind.ZodString, coerce: params?.coerce ?? false, ...processCreateParams(params) });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.number, received: ctx2.parsedType });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: "integer", received: "float", message: check.message });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.too_small, minimum: check.value, type: "number", inclusive: check.inclusive, exact: false, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.too_big, maximum: check.value, type: "number", inclusive: check.inclusive, exact: false, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.not_multiple_of, multipleOf: check.value, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.not_finite, message: check.message });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({ ...this._def, checks: [...this._def.checks, { kind, value, inclusive, message: errorUtil.toString(message) }] });
  }
  _addCheck(check) {
    return new _ZodNumber({ ...this._def, checks: [...this._def.checks, check] });
  }
  int(message) {
    return this._addCheck({ kind: "int", message: errorUtil.toString(message) });
  }
  positive(message) {
    return this._addCheck({ kind: "min", value: 0, inclusive: false, message: errorUtil.toString(message) });
  }
  negative(message) {
    return this._addCheck({ kind: "max", value: 0, inclusive: false, message: errorUtil.toString(message) });
  }
  nonpositive(message) {
    return this._addCheck({ kind: "max", value: 0, inclusive: true, message: errorUtil.toString(message) });
  }
  nonnegative(message) {
    return this._addCheck({ kind: "min", value: 0, inclusive: true, message: errorUtil.toString(message) });
  }
  multipleOf(value, message) {
    return this._addCheck({ kind: "multipleOf", value, message: errorUtil.toString(message) });
  }
  finite(message) {
    return this._addCheck({ kind: "finite", message: errorUtil.toString(message) });
  }
  safe(message) {
    return this._addCheck({ kind: "min", inclusive: true, value: Number.MIN_SAFE_INTEGER, message: errorUtil.toString(message) })._addCheck({ kind: "max", inclusive: true, value: Number.MAX_SAFE_INTEGER, message: errorUtil.toString(message) });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({ checks: [], typeName: ZodFirstPartyTypeKind.ZodNumber, coerce: params?.coerce || false, ...processCreateParams(params) });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.too_small, type: "bigint", minimum: check.value, inclusive: check.inclusive, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.too_big, type: "bigint", maximum: check.value, inclusive: check.inclusive, message: check.message });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.not_multiple_of, multipleOf: check.value, message: check.message });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.bigint, received: ctx.parsedType });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({ ...this._def, checks: [...this._def.checks, { kind, value, inclusive, message: errorUtil.toString(message) }] });
  }
  _addCheck(check) {
    return new _ZodBigInt({ ...this._def, checks: [...this._def.checks, check] });
  }
  positive(message) {
    return this._addCheck({ kind: "min", value: BigInt(0), inclusive: false, message: errorUtil.toString(message) });
  }
  negative(message) {
    return this._addCheck({ kind: "max", value: BigInt(0), inclusive: false, message: errorUtil.toString(message) });
  }
  nonpositive(message) {
    return this._addCheck({ kind: "max", value: BigInt(0), inclusive: true, message: errorUtil.toString(message) });
  }
  nonnegative(message) {
    return this._addCheck({ kind: "min", value: BigInt(0), inclusive: true, message: errorUtil.toString(message) });
  }
  multipleOf(value, message) {
    return this._addCheck({ kind: "multipleOf", value, message: errorUtil.toString(message) });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({ checks: [], typeName: ZodFirstPartyTypeKind.ZodBigInt, coerce: params?.coerce ?? false, ...processCreateParams(params) });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.boolean, received: ctx.parsedType });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({ typeName: ZodFirstPartyTypeKind.ZodBoolean, coerce: params?.coerce || false, ...processCreateParams(params) });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.date, received: ctx2.parsedType });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, { code: ZodIssueCode.invalid_date });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.too_small, message: check.message, inclusive: true, exact: false, minimum: check.value, type: "date" });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, { code: ZodIssueCode.too_big, message: check.message, inclusive: true, exact: false, maximum: check.value, type: "date" });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: new Date(input.data.getTime()) };
  }
  _addCheck(check) {
    return new _ZodDate({ ...this._def, checks: [...this._def.checks, check] });
  }
  min(minDate, message) {
    return this._addCheck({ kind: "min", value: minDate.getTime(), message: errorUtil.toString(message) });
  }
  max(maxDate, message) {
    return this._addCheck({ kind: "max", value: maxDate.getTime(), message: errorUtil.toString(message) });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({ checks: [], coerce: params?.coerce || false, typeName: ZodFirstPartyTypeKind.ZodDate, ...processCreateParams(params) });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.symbol, received: ctx.parsedType });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({ typeName: ZodFirstPartyTypeKind.ZodSymbol, ...processCreateParams(params) });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.undefined, received: ctx.parsedType });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({ typeName: ZodFirstPartyTypeKind.ZodUndefined, ...processCreateParams(params) });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.null, received: ctx.parsedType });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({ typeName: ZodFirstPartyTypeKind.ZodNull, ...processCreateParams(params) });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({ typeName: ZodFirstPartyTypeKind.ZodAny, ...processCreateParams(params) });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({ typeName: ZodFirstPartyTypeKind.ZodUnknown, ...processCreateParams(params) });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.never, received: ctx.parsedType });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({ typeName: ZodFirstPartyTypeKind.ZodNever, ...processCreateParams(params) });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.void, received: ctx.parsedType });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({ typeName: ZodFirstPartyTypeKind.ZodVoid, ...processCreateParams(params) });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.array, received: ctx.parsedType });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, { code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small, minimum: tooSmall ? def.exactLength.value : void 0, maximum: tooBig ? def.exactLength.value : void 0, type: "array", inclusive: true, exact: true, message: def.exactLength.message });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, { code: ZodIssueCode.too_small, minimum: def.minLength.value, type: "array", inclusive: true, exact: false, message: def.minLength.message });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, { code: ZodIssueCode.too_big, maximum: def.maxLength.value, type: "array", inclusive: true, exact: false, message: def.maxLength.message });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({ ...this._def, minLength: { value: minLength, message: errorUtil.toString(message) } });
  }
  max(maxLength, message) {
    return new _ZodArray({ ...this._def, maxLength: { value: maxLength, message: errorUtil.toString(message) } });
  }
  length(len, message) {
    return new _ZodArray({ ...this._def, exactLength: { value: len, message: errorUtil.toString(message) } });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({ type: schema, minLength: null, maxLength: null, exactLength: null, typeName: ZodFirstPartyTypeKind.ZodArray, ...processCreateParams(params) });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({ ...schema._def, shape: () => newShape });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({ ...schema._def, type: deepPartialify(schema.element) });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null) return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.object, received: ctx2.parsedType });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({ key: { status: "valid", value: key }, value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)), alwaysSet: key in ctx.data });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({ key: { status: "valid", value: key }, value: { status: "valid", value: ctx.data[key] } });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, { code: ZodIssueCode.unrecognized_keys, keys: extraKeys });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({ key: { status: "valid", value: key }, value: catchall._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)), alwaysSet: key in ctx.data });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({ key, value, alwaysSet: pair.alwaysSet });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({ ...this._def, unknownKeys: "strict", ...message !== void 0 ? { errorMap: (issue, ctx) => {
      const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
      if (issue.code === "unrecognized_keys") return { message: errorUtil.errToObj(message).message ?? defaultError };
      return { message: defaultError };
    } } : {} });
  }
  strip() {
    return new _ZodObject({ ...this._def, unknownKeys: "strip" });
  }
  passthrough() {
    return new _ZodObject({ ...this._def, unknownKeys: "passthrough" });
  }
  extend(augmentation) {
    return new _ZodObject({ ...this._def, shape: () => ({ ...this._def.shape(), ...augmentation }) });
  }
  merge(merging) {
    const merged = new _ZodObject({ unknownKeys: merging._def.unknownKeys, catchall: merging._def.catchall, shape: () => ({ ...this._def.shape(), ...merging._def.shape() }), typeName: ZodFirstPartyTypeKind.ZodObject });
    return merged;
  }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  catchall(index) {
    return new _ZodObject({ ...this._def, catchall: index });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({ ...this._def, shape: () => shape });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({ ...this._def, shape: () => shape });
  }
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({ ...this._def, shape: () => newShape });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({ ...this._def, shape: () => newShape });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({ shape: () => shape, unknownKeys: "strip", catchall: ZodNever.create(), typeName: ZodFirstPartyTypeKind.ZodObject, ...processCreateParams(params) });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({ shape: () => shape, unknownKeys: "strict", catchall: ZodNever.create(), typeName: ZodFirstPartyTypeKind.ZodObject, ...processCreateParams(params) });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({ shape, unknownKeys: "strip", catchall: ZodNever.create(), typeName: ZodFirstPartyTypeKind.ZodObject, ...processCreateParams(params) });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_union, unionErrors });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = { ...ctx, common: { ...ctx.common, issues: [] }, parent: null };
        return { result: await option._parseAsync({ data: ctx.data, path: ctx.path, parent: childCtx }), ctx: childCtx };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = { ...ctx, common: { ...ctx.common, issues: [] }, parent: null };
        const result = option._parseSync({ data: ctx.data, path: ctx.path, parent: childCtx });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_union, unionErrors });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({ options: types, typeName: ZodFirstPartyTypeKind.ZodUnion, ...processCreateParams(params) });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.object, received: ctx.parsedType });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_union_discriminator, options: Array.from(this.optionsMap.keys()), path: [discriminator] });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx });
    } else {
      return option._parseSync({ data: ctx.data, path: ctx.path, parent: ctx });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({ typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion, discriminator, options, optionsMap, ...processCreateParams(params) });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, { code: ZodIssueCode.invalid_intersection_types });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([this._def.left._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }), this._def.right._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx })]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({ data: ctx.data, path: ctx.path, parent: ctx }), this._def.right._parseSync({ data: ctx.data, path: ctx.path, parent: ctx }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({ left, right, typeName: ZodFirstPartyTypeKind.ZodIntersection, ...processCreateParams(params) });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.array, received: ctx.parsedType });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, { code: ZodIssueCode.too_small, minimum: this._def.items.length, inclusive: true, exact: false, type: "array" });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, { code: ZodIssueCode.too_big, maximum: this._def.items.length, inclusive: true, exact: false, type: "array" });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema) return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({ ...this._def, rest });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({ items: schemas, typeName: ZodFirstPartyTypeKind.ZodTuple, rest: null, ...processCreateParams(params) });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.object, received: ctx.parsedType });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({ key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)), value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)), alwaysSet: key in ctx.data });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({ keyType: first, valueType: second, typeName: ZodFirstPartyTypeKind.ZodRecord, ...processCreateParams(third) });
    }
    return new _ZodRecord({ keyType: ZodString.create(), valueType: first, typeName: ZodFirstPartyTypeKind.ZodRecord, ...processCreateParams(second) });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.map, received: ctx.parsedType });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return { key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])), value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"])) };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({ valueType, keyType, typeName: ZodFirstPartyTypeKind.ZodMap, ...processCreateParams(params) });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.set, received: ctx.parsedType });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, { code: ZodIssueCode.too_small, minimum: def.minSize.value, type: "set", inclusive: true, exact: false, message: def.minSize.message });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, { code: ZodIssueCode.too_big, maximum: def.maxSize.value, type: "set", inclusive: true, exact: false, message: def.maxSize.message });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted") return INVALID;
        if (element.status === "dirty") status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({ ...this._def, minSize: { value: minSize, message: errorUtil.toString(message) } });
  }
  max(maxSize, message) {
    return new _ZodSet({ ...this._def, maxSize: { value: maxSize, message: errorUtil.toString(message) } });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({ valueType, minSize: null, maxSize: null, typeName: ZodFirstPartyTypeKind.ZodSet, ...processCreateParams(params) });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.function, received: ctx.parsedType });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({ data: args, path: ctx.path, errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x), issueData: { code: ZodIssueCode.invalid_arguments, argumentsError: error } });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({ data: returns, path: ctx.path, errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x), issueData: { code: ZodIssueCode.invalid_return_type, returnTypeError: error } });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({ ...this._def, args: ZodTuple.create(items).rest(ZodUnknown.create()) });
  }
  returns(returnType) {
    return new _ZodFunction({ ...this._def, returns: returnType });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({ args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()), returns: returns || ZodUnknown.create(), typeName: ZodFirstPartyTypeKind.ZodFunction, ...processCreateParams(params) });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({ getter, typeName: ZodFirstPartyTypeKind.ZodLazy, ...processCreateParams(params) });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, { received: ctx.data, code: ZodIssueCode.invalid_literal, expected: this._def.value });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({ value, typeName: ZodFirstPartyTypeKind.ZodLiteral, ...processCreateParams(params) });
};
function createZodEnum(values, params) {
  return new ZodEnum({ values, typeName: ZodFirstPartyTypeKind.ZodEnum, ...processCreateParams(params) });
}
var ZodEnum = class _ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, { expected: util.joinValues(expectedValues), received: ctx.parsedType, code: ZodIssueCode.invalid_type });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, { received: ctx.data, code: ZodIssueCode.invalid_enum_value, options: expectedValues });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, { ...this._def, ...newDef });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), { ...this._def, ...newDef });
  }
};
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, { expected: util.joinValues(expectedValues), received: ctx.parsedType, code: ZodIssueCode.invalid_type });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, { received: ctx.data, code: ZodIssueCode.invalid_enum_value, options: expectedValues });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({ values, typeName: ZodFirstPartyTypeKind.ZodNativeEnum, ...processCreateParams(params) });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.promise, received: ctx.parsedType });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, { path: ctx.path, errorMap: ctx.common.contextualErrorMap });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({ type: schema, typeName: ZodFirstPartyTypeKind.ZodPromise, ...processCreateParams(params) });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = { addIssue: (arg) => {
      addIssueToContext(ctx, arg);
      if (arg.fatal) {
        status.abort();
      } else {
        status.dirty();
      }
    }, get path() {
      return ctx.path;
    } };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted") return INVALID;
          const result = await this._def.schema._parseAsync({ data: processed2, path: ctx.path, parent: ctx });
          if (result.status === "aborted") return INVALID;
          if (result.status === "dirty") return DIRTY(result.value);
          if (status.value === "dirty") return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted") return INVALID;
        const result = this._def.schema._parseSync({ data: processed, path: ctx.path, parent: ctx });
        if (result.status === "aborted") return INVALID;
        if (result.status === "dirty") return DIRTY(result.value);
        if (status.value === "dirty") return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({ data: ctx.data, path: ctx.path, parent: ctx });
        if (inner.status === "aborted") return INVALID;
        if (inner.status === "dirty") status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted") return INVALID;
          if (inner.status === "dirty") status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base2 = this._def.schema._parseSync({ data: ctx.data, path: ctx.path, parent: ctx });
        if (!isValid(base2)) return INVALID;
        const result = effect.transform(base2.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base2) => {
          if (!isValid(base2)) return INVALID;
          return Promise.resolve(effect.transform(base2.value, checkCtx)).then((result) => ({ status: status.value, value: result }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({ schema, typeName: ZodFirstPartyTypeKind.ZodEffects, effect, ...processCreateParams(params) });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({ schema, effect: { type: "preprocess", transform: preprocess }, typeName: ZodFirstPartyTypeKind.ZodEffects, ...processCreateParams(params) });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({ innerType: type, typeName: ZodFirstPartyTypeKind.ZodOptional, ...processCreateParams(params) });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({ innerType: type, typeName: ZodFirstPartyTypeKind.ZodNullable, ...processCreateParams(params) });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({ data, path: ctx.path, parent: ctx });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({ innerType: type, typeName: ZodFirstPartyTypeKind.ZodDefault, defaultValue: typeof params.default === "function" ? params.default : () => params.default, ...processCreateParams(params) });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = { ...ctx, common: { ...ctx.common, issues: [] } };
    const result = this._def.innerType._parse({ data: newCtx.data, path: newCtx.path, parent: { ...newCtx } });
    if (isAsync(result)) {
      return result.then((result2) => {
        return { status: "valid", value: result2.status === "valid" ? result2.value : this._def.catchValue({ get error() {
          return new ZodError(newCtx.common.issues);
        }, input: newCtx.data }) };
      });
    } else {
      return { status: "valid", value: result.status === "valid" ? result.value : this._def.catchValue({ get error() {
        return new ZodError(newCtx.common.issues);
      }, input: newCtx.data }) };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({ innerType: type, typeName: ZodFirstPartyTypeKind.ZodCatch, catchValue: typeof params.catch === "function" ? params.catch : () => params.catch, ...processCreateParams(params) });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, { code: ZodIssueCode.invalid_type, expected: ZodParsedType.nan, received: ctx.parsedType });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({ typeName: ZodFirstPartyTypeKind.ZodNaN, ...processCreateParams(params) });
};
var BRAND = /* @__PURE__ */ Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({ data, path: ctx.path, parent: ctx });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx });
        if (inResult.status === "aborted") return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({ data: inResult.value, path: ctx.path, parent: ctx });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({ data: ctx.data, path: ctx.path, parent: ctx });
      if (inResult.status === "aborted") return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return { status: "dirty", value: inResult.value };
      } else {
        return this._def.out._parseSync({ data: inResult.value, path: ctx.path, parent: ctx });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({ in: a, out: b, typeName: ZodFirstPartyTypeKind.ZodPipeline });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({ innerType: type, typeName: ZodFirstPartyTypeKind.ZodReadonly, ...processCreateParams(params) });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check) return ZodAny.create().superRefine((data, ctx) => {
    const r = check(data);
    if (r instanceof Promise) {
      return r.then((r3) => {
        if (!r3) {
          const params = cleanParams(_params, data);
          const _fatal = params.fatal ?? fatal ?? true;
          ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
        }
      });
    }
    if (!r) {
      const params = cleanParams(_params, data);
      const _fatal = params.fatal ?? fatal ?? true;
      ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
    }
    return;
  });
  return ZodAny.create();
}
var late = { object: ZodObject.lazycreate };
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = { message: `Input not instance of ${cls.name}` }) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = { string: ((arg) => ZodString.create({ ...arg, coerce: true })), number: ((arg) => ZodNumber.create({ ...arg, coerce: true })), boolean: ((arg) => ZodBoolean.create({ ...arg, coerce: true })), bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })), date: ((arg) => ZodDate.create({ ...arg, coerce: true })) };
var NEVER = INVALID;
init_define_process_env();
init_define_process_env();
var import_index_browser = __toESM(require_index_browser(), 1);
init_define_process_env();
var ESQUEMA = [{ "name": "Usuario", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "nome", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "email", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": true, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "senhaHash", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "criadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }, { "name": "historicos", "kind": "object", "isList": true, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Historico", "relationName": "HistoricoToUsuario", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }, { "name": "reconciliacoes", "kind": "object", "isList": true, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Reconciliacao", "relationName": "ReconciliacaoToUsuario", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }] }, { "name": "Categoria", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "nome", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": true, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "cor", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "String", "default": "#64748b", "isUpdatedAt": false }, { "name": "casas", "kind": "object", "isList": true, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Casa", "relationName": "CasaToCategoria", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }] }, { "name": "Casa", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "nome", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "logoUrl", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "saldoAtual", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Decimal", "default": 0, "isUpdatedAt": false, "casas": null }, { "name": "status", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "String", "default": "ATIVA", "isUpdatedAt": false }, { "name": "favorita", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Boolean", "default": false, "isUpdatedAt": false }, { "name": "observacoes", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "loginUsuario", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "emailUtilizado", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "titular", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "String", "default": "Principal", "isUpdatedAt": false }, { "name": "limitacao", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "String", "default": "NORMAL", "isUpdatedAt": false }, { "name": "moeda", "kind": "enum", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Moeda", "default": "BRL", "isUpdatedAt": false, "valores": ["BRL", "USD"] }, { "name": "arquivada", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Boolean", "default": false, "isUpdatedAt": false }, { "name": "arquivadaEm", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "leitor", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "leituraDesde", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "ultimaLeituraSaldoEm", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "origemPadraoId", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "incluirNoAtualizar", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Boolean", "default": false, "isUpdatedAt": false }, { "name": "planilhaProstake", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "categoriaId", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "categoria", "kind": "object", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Categoria", "relationName": "CasaToCategoria", "relationFromFields": ["categoriaId"], "relationToFields": ["id"], "isUpdatedAt": false }, { "name": "criadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }, { "name": "atualizadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": true }, { "name": "ultimaAtualizacao", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "historicos", "kind": "object", "isList": true, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Historico", "relationName": "CasaToHistorico", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }, { "name": "snapshotCasas", "kind": "object", "isList": true, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "SnapshotCasa", "relationName": "CasaToSnapshotCasa", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }, { "name": "movimentacoes", "kind": "object", "isList": true, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Movimentacao", "relationName": "CasaToMovimentacao", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }, { "name": "itensLeitura", "kind": "object", "isList": true, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "ItemLeitura", "relationName": "CasaToItemLeitura", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }] }, { "name": "Historico", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "casaId", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "casa", "kind": "object", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Casa", "relationName": "CasaToHistorico", "relationFromFields": ["casaId"], "relationToFields": ["id"], "relationOnDelete": "Cascade", "isUpdatedAt": false }, { "name": "valorAnterior", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "valorNovo", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "diferenca", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "tipo", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "String", "default": "ATUALIZACAO_INDIVIDUAL", "isUpdatedAt": false }, { "name": "observacao", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "usuarioId", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "usuario", "kind": "object", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Usuario", "relationName": "HistoricoToUsuario", "relationFromFields": ["usuarioId"], "relationToFields": ["id"], "isUpdatedAt": false }, { "name": "movimentacaoId", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "criadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }] }, { "name": "Reconciliacao", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "data", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }, { "name": "concluida", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Boolean", "default": false, "isUpdatedAt": false }, { "name": "usuarioId", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "usuario", "kind": "object", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Usuario", "relationName": "ReconciliacaoToUsuario", "relationFromFields": ["usuarioId"], "relationToFields": ["id"], "isUpdatedAt": false }, { "name": "snapshot", "kind": "object", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Snapshot", "relationName": "ReconciliacaoToSnapshot", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }] }, { "name": "Snapshot", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "reconciliacaoId", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": true, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "reconciliacao", "kind": "object", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Reconciliacao", "relationName": "ReconciliacaoToSnapshot", "relationFromFields": ["reconciliacaoId"], "relationToFields": ["id"], "isUpdatedAt": false }, { "name": "data", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }, { "name": "patrimonioTotal", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "saldoBanco", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "somaSaldosCasas", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "quantidadeCasas", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Int", "isUpdatedAt": false }, { "name": "casas", "kind": "object", "isList": true, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "SnapshotCasa", "relationName": "SnapshotToSnapshotCasa", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }, { "name": "tipo", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "String", "default": "RECONCILIACAO", "isUpdatedAt": false }, { "name": "cotacao", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": 6 }] }, { "name": "SnapshotCasa", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "snapshotId", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "snapshot", "kind": "object", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Snapshot", "relationName": "SnapshotToSnapshotCasa", "relationFromFields": ["snapshotId"], "relationToFields": ["id"], "relationOnDelete": "Cascade", "isUpdatedAt": false }, { "name": "casaId", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "casa", "kind": "object", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Casa", "relationName": "CasaToSnapshotCasa", "relationFromFields": ["casaId"], "relationToFields": ["id"], "isUpdatedAt": false }, { "name": "nome", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "saldo", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "moeda", "kind": "enum", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Moeda", "default": "BRL", "isUpdatedAt": false, "valores": ["BRL", "USD"] }, { "name": "saldoOriginal", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "cotacao", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": 6 }, { "name": "disponivel", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "emApostas", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "esperado", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "diferenca", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "statusFechamento", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "detalhe", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Json", "isUpdatedAt": false }] }, { "name": "Configuracao", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": "singleton", "isUpdatedAt": false }, { "name": "saldoBanco", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Decimal", "default": 0, "isUpdatedAt": false, "casas": null }, { "name": "apostasPendentes", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Decimal", "default": 0, "isUpdatedAt": false, "casas": null }, { "name": "saquesEmTransito", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Decimal", "default": 0, "isUpdatedAt": false, "casas": null }, { "name": "diasParaAlertaPendente", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Int", "default": 3, "isUpdatedAt": false }, { "name": "temaEscuro", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Boolean", "default": true, "isUpdatedAt": false }, { "name": "unidadeUsd", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Decimal", "default": 20, "isUpdatedAt": false, "casas": null }, { "name": "prostakePlanilhas", "kind": "scalar", "isList": true, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "String", "default": [], "isUpdatedAt": false }, { "name": "prostakeFiltros", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Json", "isUpdatedAt": false }, { "name": "baseFixa", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Decimal", "default": 1e4, "isUpdatedAt": false, "casas": null }, { "name": "bancoAtualizadoEm", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "atualizadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": true }] }, { "name": "Movimentacao", "uniqueFields": [["casaId", "idExterno"]], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "casaId", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "casa", "kind": "object", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Casa", "relationName": "CasaToMovimentacao", "relationFromFields": ["casaId"], "relationToFields": ["id"], "relationOnDelete": "Cascade", "isUpdatedAt": false }, { "name": "tipo", "kind": "enum", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "TipoMovimentacao", "isUpdatedAt": false, "valores": ["SALDO_INICIAL", "DEPOSITO", "SAQUE", "APOSTA", "RESULTADO", "AJUSTE", "BONUS", "TRANSF_SAIDA", "TRANSF_ENTRADA"] }, { "name": "valor", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "data", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }, { "name": "cotacao", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": 6 }, { "name": "descricao", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "odd", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": 3 }, { "name": "freebet", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Boolean", "default": false, "isUpdatedAt": false }, { "name": "apostaId", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": true, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "aposta", "kind": "object", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Movimentacao", "relationName": "ResultadoDaAposta", "relationFromFields": ["apostaId"], "relationToFields": ["id"], "relationOnDelete": "Cascade", "isUpdatedAt": false }, { "name": "resultadoDe", "kind": "object", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Movimentacao", "relationName": "ResultadoDaAposta", "relationFromFields": [], "relationToFields": [], "isUpdatedAt": false }, { "name": "resultado", "kind": "enum", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "TipoResultado", "isUpdatedAt": false, "valores": ["GREEN", "RED", "VOID", "CASHOUT"] }, { "name": "fechadaEm", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "fechadaEmOrigem", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "fechadaSemResultadoEm", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "statusSaque", "kind": "enum", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "StatusSaque", "isUpdatedAt": false, "valores": ["SOLICITADO", "RECEBIDO"] }, { "name": "recebidoEm", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "valorRecebidoBrl", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "atualizaBanco", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Boolean", "default": false, "isUpdatedAt": false }, { "name": "aplicaNoSaldo", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Boolean", "default": true, "isUpdatedAt": false }, { "name": "transferenciaId", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "idExterno", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "criadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }, { "name": "atualizadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": true }] }, { "name": "ItemLeitura", "uniqueFields": [["casaId", "idExterno"]], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "casaId", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "casa", "kind": "object", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Casa", "relationName": "CasaToItemLeitura", "relationFromFields": ["casaId"], "relationToFields": ["id"], "relationOnDelete": "Cascade", "isUpdatedAt": false }, { "name": "idExterno", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "tipo", "kind": "enum", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "TipoMovimentacao", "isUpdatedAt": false, "valores": ["SALDO_INICIAL", "DEPOSITO", "SAQUE", "APOSTA", "RESULTADO", "AJUSTE", "BONUS", "TRANSF_SAIDA", "TRANSF_ENTRADA"] }, { "name": "valor", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "moeda", "kind": "enum", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Moeda", "isUpdatedAt": false, "valores": ["BRL", "USD"] }, { "name": "data", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "statusCasa", "kind": "enum", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "StatusCasaLeitura", "isUpdatedAt": false, "valores": ["CONCLUIDO", "PENDENTE"] }, { "name": "concluidoEm", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "estado", "kind": "enum", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "EstadoItemLeitura", "default": "NOVO", "isUpdatedAt": false, "valores": ["NOVO", "APROVADO", "IGNORADO", "JA_LANCADO"] }, { "name": "movimentacaoId", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "lidoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }, { "name": "atualizadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": true }] }, { "name": "Cotacao", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "moeda", "kind": "enum", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Moeda", "isUpdatedAt": false, "valores": ["BRL", "USD"] }, { "name": "valor", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": 6 }, { "name": "fonte", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "obtidaEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }] }, { "name": "Backup", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "tipo", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "arquivoUrl", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "criadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }] }, { "name": "MesBanca", "uniqueFields": [], "fields": [{ "name": "mes", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "base", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "baseEditada", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "Boolean", "default": false, "isUpdatedAt": false }, { "name": "cotacaoBase", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": 6 }, { "name": "usdNaBase", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "retirada", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "fechadoEm", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "resultado", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Json", "isUpdatedAt": false }, { "name": "atualizadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": true }] }, { "name": "ProstakeLeitura", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "lidaEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }, { "name": "planilhas", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Json", "isUpdatedAt": false }, { "name": "relatorio", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Json", "isUpdatedAt": false }, { "name": "respostas", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Json", "isUpdatedAt": false }] }, { "name": "MovimentoExterno", "uniqueFields": [], "fields": [{ "name": "id", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": true, "hasDefaultValue": true, "type": "String", "default": { "name": "cuid", "args": [] }, "isUpdatedAt": false }, { "name": "data", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "DateTime", "isUpdatedAt": false }, { "name": "valor", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "Decimal", "isUpdatedAt": false, "casas": null }, { "name": "descricao", "kind": "scalar", "isList": false, "isRequired": false, "isUnique": false, "isId": false, "hasDefaultValue": false, "type": "String", "isUpdatedAt": false }, { "name": "criadoEm", "kind": "scalar", "isList": false, "isRequired": true, "isUnique": false, "isId": false, "hasDefaultValue": true, "type": "DateTime", "default": { "name": "now", "args": [] }, "isUpdatedAt": false }] }];
var Decimal2 = import_index_browser.default.Decimal;
var { objectEnumValues: objectEnumValues2 } = import_index_browser.default;
var NULOS = [objectEnumValues2.instances.DbNull, objectEnumValues2.instances.JsonNull, objectEnumValues2.instances.AnyNull];
var ehNulo = (v) => NULOS.includes(v);
var PrismaClientKnownRequestError = class extends Error {
  constructor(code, msg, meta) {
    super(msg);
    this.name = "PrismaClientKnownRequestError";
    this.code = code;
    this.meta = meta;
  }
};
var erro = (code, msg, meta) => new PrismaClientKnownRequestError(code, msg, meta);
var Sql = class {
  constructor(strings, values) {
    this.strings = strings;
    this.values = values;
  }
};
var sql = (s2, ...v) => new Sql([...s2], v);
var join = (lista2) => new Sql(["", ...lista2.slice(1).map(() => ","), ""], [...lista2]);
var empty = new Sql([""], []);
var Prisma = { Decimal: Decimal2, sql, join, empty, PrismaClientKnownRequestError, DbNull: NULOS[0], JsonNull: NULOS[1], AnyNull: NULOS[2] };
var MODELOS = Object.fromEntries(ESQUEMA.map((m) => [m.name, { ...m, campos: Object.fromEntries(m.fields.map((f) => [f.name, f])) }]));
var TODAS = ESQUEMA.map((m) => m.name);
var chaveModelo = (n2) => n2[0].toLowerCase() + n2.slice(1);
var pk = (m) => m.fields.find((f) => f.isId).name;
function ligacao(m, f) {
  if (f.relationFromFields?.length) return { alvo: f.type, meu: f.relationFromFields[0], dele: f.relationToFields[0], dono: true };
  const o = MODELOS[f.type].fields.find((g) => g.relationName === f.relationName && g.relationFromFields?.length);
  return { alvo: f.type, meu: o.relationToFields[0], dele: o.relationFromFields[0], dono: false };
}
var seq = 0;
var cuid = () => {
  const acaso = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(36).padStart(2, "0")).join("");
  return `c${Date.now().toString(36)}${(seq++ % 1e6).toString(36).padStart(4, "0")}${acaso.slice(0, 12)}`;
};
function entra(f, v) {
  if (v === null || ehNulo(v)) return null;
  if (f.isList) return [...Array.isArray(v) ? v : v.set ?? []];
  switch (f.type) {
    case "Decimal": {
      const d = new Decimal2(v);
      if (!d.isFinite()) throw new Error(`Valor inválido em ${f.name}`);
      return f.casas == null ? d : d.toDecimalPlaces(f.casas, Decimal2.ROUND_HALF_UP);
    }
    case "DateTime": {
      const d = new Date(v);
      if (Number.isNaN(d.getTime())) throw new Error(`Data inválida em ${f.name}`);
      return d;
    }
    case "Int":
      if (!Number.isInteger(v)) throw new Error(`Inteiro inválido em ${f.name}`);
      return v;
    case "Json":
      return JSON.parse(JSON.stringify(v));
    case "String":
      if (typeof v !== "string") throw new Error(`Texto inválido em ${f.name}`);
      return v;
    case "Boolean":
      if (typeof v !== "boolean") throw new Error(`Sim/não inválido em ${f.name}`);
      return v;
    default:
      if (f.kind === "enum" && f.valores && !f.valores.includes(v)) throw new Error(`Valor "${v}" não existe em ${f.name}`);
      return v;
  }
}
function sai(f, v) {
  if (v == null) return null;
  if (f.isList) return [...v];
  if (f.type === "DateTime") return new Date(v);
  return f.type === "Json" ? structuredClone(v) : v;
}
function padrao(f) {
  if (f.isUpdatedAt) return /* @__PURE__ */ new Date();
  if (!f.hasDefaultValue) return f.isList ? [] : null;
  const d = f.default;
  if (d && typeof d === "object" && !Array.isArray(d)) return d.name === "now" ? /* @__PURE__ */ new Date() : cuid();
  return entra(f, d);
}
var num = (v) => v instanceof Date ? v.getTime() : v;
function comparar(a, b) {
  if (a instanceof Decimal2 || b instanceof Decimal2) return new Decimal2(a).cmp(new Decimal2(b));
  const x = num(a);
  const y = num(b);
  return x < y ? -1 : x > y ? 1 : 0;
}
var COLACAO = new Intl.Collator("en");
function ordenado(v) {
  if (Array.isArray(v)) return v.map(ordenado);
  if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).sort().map((k) => [k, ordenado(v[k])]));
  return v;
}
var igualJson = (a, b) => JSON.stringify(ordenado(a)) === JSON.stringify(ordenado(b));
var e3 = (l) => l.some((x) => x === false) ? false : l.some((x) => x === null) ? null : true;
var ou3 = (l) => l.some((x) => x === true) ? true : l.some((x) => x === null) ? null : false;
var nao3 = (x) => x === null ? null : !x;
var lista = (x) => Array.isArray(x) ? x : [x];
function condCampo(f, v, c) {
  if (c === void 0) return true;
  if (c === null || ehNulo(c)) return v == null;
  const simples = typeof c !== "object" || c instanceof Date || c instanceof Decimal2;
  if (simples) return v == null ? null : f.type === "Json" ? igualJson(v, c) : comparar(v, entra(f, c)) === 0;
  const partes = [];
  const alvo = c.path ? c.path.reduce((o, k) => o && typeof o === "object" ? o[k] : void 0, v) : v;
  const val = alvo === void 0 ? null : alvo;
  const insens = c.mode === "insensitive";
  const t = (x) => insens && typeof x === "string" ? x.toLowerCase() : x;
  for (const [op, b] of Object.entries(c)) {
    if (b === void 0 || op === "path" || op === "mode") continue;
    if (op === "not") {
      partes.push(b === null || ehNulo(b) ? val != null : val == null ? null : nao3(condCampo(f, val, b)));
      continue;
    }
    if (op === "equals") {
      partes.push(b === null || ehNulo(b) ? val == null : val == null ? null : f.type === "Json" ? igualJson(val, b) : insens ? t(val) === t(b) : comparar(val, entra(f, b)) === 0);
      continue;
    }
    if (val == null) {
      partes.push(null);
      continue;
    }
    if (op === "in" || op === "notIn") {
      const tem = b.some((x) => x != null && comparar(val, entra(f, x)) === 0);
      partes.push(op === "in" ? tem : !tem);
    } else if (op === "gt") partes.push(comparar(val, entra(f, b)) > 0);
    else if (op === "gte") partes.push(comparar(val, entra(f, b)) >= 0);
    else if (op === "lt") partes.push(comparar(val, entra(f, b)) < 0);
    else if (op === "lte") partes.push(comparar(val, entra(f, b)) <= 0);
    else if (op === "contains") partes.push(t(val).includes(t(b)));
    else if (op === "startsWith") partes.push(t(val).startsWith(t(b)));
    else if (op === "endsWith") partes.push(t(val).endsWith(t(b)));
    else throw new Error(`Banco local: operador "${op}" não existe`);
  }
  return e3(partes);
}
var Leitor = class {
  constructor(estado) {
    this.estado = estado;
    this.indices = /* @__PURE__ */ new Map();
  }
  tabela(n2) {
    return this.estado.get(n2);
  }
  por(n2, campo, v) {
    if (v == null) return [];
    if (campo === pk(MODELOS[n2])) {
      const r = this.tabela(n2).get(v);
      return r ? [r] : [];
    }
    const k = `${n2}.${campo}`;
    let idx = this.indices.get(k);
    if (!idx) {
      idx = /* @__PURE__ */ new Map();
      for (const r of this.tabela(n2).values()) {
        if (r[campo] == null) continue;
        if (!idx.has(r[campo])) idx.set(r[campo], []);
        idx.get(r[campo]).push(r);
      }
      this.indices.set(k, idx);
    }
    return idx.get(v) ?? [];
  }
  condRelacao(m, f, r, c) {
    const l = ligacao(m, f);
    const alvo = MODELOS[l.alvo];
    const rel = this.por(l.alvo, l.dele, r[l.meu]);
    if (f.isList) {
      const p = [];
      if (c.some) p.push(rel.some((x) => this.cond(alvo, x, c.some) === true));
      if (c.none) p.push(!rel.some((x) => this.cond(alvo, x, c.none) === true));
      if (c.every) p.push(rel.every((x) => this.cond(alvo, x, c.every) === true));
      return e3(p);
    }
    const um = rel[0] ?? null;
    if (c === null) return !um;
    const bate = (w) => w === null ? !um : !!um && this.cond(alvo, um, w) === true;
    if (!("is" in c) && !("isNot" in c)) return bate(c);
    return e3([..."is" in c ? [bate(c.is)] : [], ..."isNot" in c ? [!bate(c.isNot)] : []]);
  }
  cond(m, r, w) {
    if (!w) return true;
    const partes = [];
    for (const [k, c] of Object.entries(w)) {
      if (c === void 0) continue;
      if (k === "AND") partes.push(e3(lista(c).map((x) => this.cond(m, r, x))));
      else if (k === "OR") partes.push(ou3(c.map((x) => this.cond(m, r, x))));
      else if (k === "NOT") partes.push(e3(lista(c).map((x) => nao3(this.cond(m, r, x)))));
      else {
        const f = m.campos[k];
        if (!f) {
          const u = m.uniqueFields?.find((x) => x.join("_") === k);
          if (!u) throw new Error(`Banco local: campo ${m.name}.${k} não existe`);
          partes.push(e3(u.map((x) => condCampo(m.campos[x], r[x], c[x]))));
        } else partes.push(f.kind === "object" ? this.condRelacao(m, f, r, c) : condCampo(f, r[k], c));
      }
    }
    return e3(partes);
  }
  valorOrdem(m, r, o) {
    const [[k, v]] = Object.entries(o);
    const f = m.campos[k];
    if (f.kind === "object") {
      const l = ligacao(m, f);
      const um = this.por(l.alvo, l.dele, r[l.meu])[0];
      return um ? this.valorOrdem(MODELOS[l.alvo], um, v) : [null, Object.values(v)[0]];
    }
    return [r[k], typeof v === "string" ? v : v.sort, f];
  }
  ordenar(m, linhas, orderBy) {
    const os = lista(orderBy ?? []).flatMap((o) => Object.entries(o ?? {}).map(([k, v]) => ({ [k]: v })));
    if (!os.length) return linhas;
    return [...linhas].sort((a, b) => {
      for (const o of os) {
        const [x, sentido, f] = this.valorOrdem(m, a, o);
        const [y] = this.valorOrdem(m, b, o);
        let c;
        if (x == null || y == null) c = (x == null ? 1 : 0) - (y == null ? 1 : 0);
        else if (f?.kind === "enum" && f.valores) c = f.valores.indexOf(x) - f.valores.indexOf(y);
        else c = typeof x === "string" ? COLACAO.compare(x, y) : comparar(x, y);
        if (sentido === "desc") c = -c;
        if (c) return c;
      }
      return 0;
    });
  }
  achar(m, a = {}) {
    const w = a.where ?? {};
    const id = w[pk(m)];
    const base2 = typeof id === "string" ? this.por(m.name, pk(m), id) : [...this.tabela(m.name).values()];
    let linhas = this.ordenar(m, base2.filter((r) => this.cond(m, r, w) === true), a.orderBy);
    if (a.cursor) throw new Error("Banco local: cursor não existe");
    if (a.distinct) {
      const vistos = /* @__PURE__ */ new Set();
      linhas = linhas.filter((r) => {
        const k = JSON.stringify(lista(a.distinct).map((c) => r[c]));
        return vistos.has(k) ? false : vistos.add(k);
      });
    }
    if (a.skip) linhas = linhas.slice(a.skip);
    if (a.take != null) linhas = a.take < 0 ? linhas.slice(a.take) : linhas.slice(0, a.take);
    return linhas;
  }
  projetar(m, r, a = {}) {
    const out = {};
    if (!a.select) {
      for (const f of m.fields) if (f.kind !== "object") out[f.name] = sai(f, r[f.name]);
    }
    for (const [k, v] of Object.entries(a.select ?? a.include ?? {})) {
      if (!v) continue;
      if (k === "_count") {
        out._count = {};
        for (const [rk, rv] of Object.entries(v.select ?? {})) {
          if (!rv) continue;
          const l2 = ligacao(m, m.campos[rk]);
          out._count[rk] = this.por(l2.alvo, l2.dele, r[l2.meu]).filter((x) => this.cond(MODELOS[l2.alvo], x, rv.where) === true).length;
        }
        continue;
      }
      const f = m.campos[k];
      if (!f) throw new Error(`Banco local: campo ${m.name}.${k} não existe`);
      if (f.kind !== "object") {
        out[k] = sai(f, r[k]);
        continue;
      }
      const l = ligacao(m, f);
      const alvo = MODELOS[l.alvo];
      const arg = v === true ? {} : v;
      const rel = this.por(l.alvo, l.dele, r[l.meu]);
      if (!f.isList) {
        out[k] = rel[0] ? this.projetar(alvo, rel[0], arg) : null;
        continue;
      }
      let ls = this.ordenar(alvo, rel.filter((x) => this.cond(alvo, x, arg.where) === true), arg.orderBy);
      if (arg.skip) ls = ls.slice(arg.skip);
      if (arg.take != null) ls = ls.slice(0, arg.take);
      out[k] = ls.map((x) => this.projetar(alvo, x, arg));
    }
    return out;
  }
};
var Escritor = class extends Leitor {
  constructor(estado) {
    super(new Map(estado));
    this.mexidas = /* @__PURE__ */ new Set();
  }
  mexer(n2) {
    if (!this.mexidas.has(n2)) {
      this.estado.set(n2, new Map(this.estado.get(n2)));
      this.mexidas.add(n2);
    }
    for (const k of [...this.indices.keys()]) if (k.startsWith(`${n2}.`)) this.indices.delete(k);
    return this.estado.get(n2);
  }
  conferir(m, nova, antiga) {
    for (const f of m.fields) if (f.kind !== "object" && f.isRequired && nova[f.name] == null) throw new Error(`Banco local: falta ${m.name}.${f.name}`);
    const unicos = [...m.fields.filter((f) => f.isUnique).map((f) => [f.name]), ...m.uniqueFields ?? []];
    for (const u of unicos) {
      if (u.some((c) => nova[c] == null) || antiga && u.every((c) => antiga[c] === nova[c])) continue;
      for (const x of this.tabela(m.name).values()) if (x[pk(m)] !== nova[pk(m)] && u.every((c) => x[c] === nova[c])) throw erro("P2002", `Já existe ${m.name} com ${u.join(", ")}`, { modelName: m.name, target: u });
    }
    for (const f of m.fields) {
      if (f.kind !== "object" || !f.relationFromFields?.length) continue;
      const v = nova[f.relationFromFields[0]];
      if (v != null && v !== antiga?.[f.relationFromFields[0]] && !this.por(f.type, f.relationToFields[0], v).length) throw erro("P2003", `${m.name}.${f.name} não existe`, { field_name: f.name });
    }
  }
  criar(m, data) {
    const nova = {};
    const filhos = [];
    for (const f of m.fields) if (f.kind !== "object") nova[f.name] = data[f.name] === void 0 ? padrao(f) : entra(f, data[f.name]);
    for (const [k, v] of Object.entries(data)) {
      const f = m.campos[k];
      if (!f) throw new Error(`Banco local: campo ${m.name}.${k} não existe`);
      if (f.kind !== "object" || v === void 0) continue;
      const l = ligacao(m, f);
      if (!l.dono) filhos.push([l, v]);
      else if (v.connect) nova[l.meu] = umOuErro(this.achar(MODELOS[l.alvo], { where: v.connect })[0], MODELOS[l.alvo])[l.dele];
      else if (v.create) nova[l.meu] = this.criar(MODELOS[l.alvo], v.create)[l.dele];
      else throw new Error(`Banco local: ${m.name}.${k} não entendido`);
    }
    this.conferir(m, nova, null);
    const t = this.mexer(m.name);
    if (t.has(nova[pk(m)])) throw erro("P2002", `Já existe ${m.name}`, { modelName: m.name, target: [pk(m)] });
    t.set(nova[pk(m)], nova);
    for (const [l, v] of filhos) {
      const novos = [...v.create ? lista(v.create) : [], ...v.createMany ? lista(v.createMany.data) : []];
      for (const n2 of novos) this.criar(MODELOS[l.alvo], { ...n2, [l.dele]: nova[l.meu] });
    }
    return nova;
  }
  mudar(m, antiga, data) {
    const nova = { ...antiga };
    for (const [k, v] of Object.entries(data)) {
      if (v === void 0) continue;
      const f = m.campos[k];
      if (!f) throw new Error(`Banco local: campo ${m.name}.${k} não existe`);
      if (f.kind === "object") {
        const l = ligacao(m, f);
        if (l.dono && v.connect) nova[l.meu] = umOuErro(this.achar(MODELOS[l.alvo], { where: v.connect })[0], MODELOS[l.alvo])[l.dele];
        else if (l.dono && v.disconnect) nova[l.meu] = null;
        else if (!l.dono && v.create) for (const n2 of lista(v.create)) this.criar(MODELOS[l.alvo], { ...n2, [l.dele]: antiga[l.meu] });
        else throw new Error(`Banco local: ${m.name}.${k} não entendido`);
        continue;
      }
      const op = v && typeof v === "object" && f.type !== "Json" && !(v instanceof Date) && !(v instanceof Decimal2) && !f.isList ? v : null;
      if (op && "increment" in op) nova[k] = entra(f, f.type === "Decimal" ? new Decimal2(antiga[k] ?? 0).plus(op.increment) : (antiga[k] ?? 0) + op.increment);
      else if (op && "decrement" in op) nova[k] = entra(f, f.type === "Decimal" ? new Decimal2(antiga[k] ?? 0).minus(op.decrement) : (antiga[k] ?? 0) - op.decrement);
      else if (op && "set" in op) nova[k] = entra(f, op.set);
      else nova[k] = entra(f, v);
    }
    for (const f of m.fields) if (f.isUpdatedAt && data[f.name] === void 0) nova[f.name] = /* @__PURE__ */ new Date();
    this.conferir(m, nova, antiga);
    const t = this.mexer(m.name);
    if (nova[pk(m)] !== antiga[pk(m)]) t.delete(antiga[pk(m)]);
    t.set(nova[pk(m)], nova);
    return nova;
  }
  apagar(m, r) {
    for (const o of ESQUEMA) for (const f of o.fields) {
      if (f.kind !== "object" || f.type !== m.name || !f.relationFromFields?.length) continue;
      const om = MODELOS[o.name];
      const deles = [...this.por(o.name, f.relationFromFields[0], r[f.relationToFields[0]])];
      if (!deles.length) continue;
      if (f.relationOnDelete === "Cascade") for (const d of deles) this.apagar(om, d);
      else if (f.isRequired) throw erro("P2003", `${o.name} usa ${m.name}`, { field_name: f.name });
      else for (const d of deles) this.mudar(om, d, { [f.relationFromFields[0]]: null });
    }
    this.mexer(m.name).delete(r[pk(m)]);
  }
};
function achatar(strings, values, s2 = { texto: "", vals: [] }) {
  strings.forEach((t, i) => {
    s2.texto += t;
    if (i >= values.length) return;
    const v = values[i];
    if (v instanceof Sql) achatar(v.strings, v.values, s2);
    else {
      s2.vals.push(v);
      s2.texto += `$${s2.vals.length}`;
    }
  });
  return s2;
}
var naoEntendi = (t) => new Error(`Banco local: SQL não entendido (${t.slice(0, 120)})`);
function expressao(texto2, vals) {
  const t = texto2.trim();
  if (/^\$\d+$/.test(t)) return () => vals[Number(t.slice(1)) - 1];
  if (/^'[^']*'$/.test(t)) return () => t.slice(1, -1);
  if (/^now\(\)$/i.test(t)) return () => /* @__PURE__ */ new Date();
  const partes = t.split(/(->>?)/).map((x) => x.trim());
  const campo = partes[0].replace(/"/g, "");
  if (!/^\w+$/.test(campo)) throw naoEntendi(t);
  const passos = [];
  for (let i = 1; i < partes.length; i += 2) passos.push([partes[i], partes[i + 1].replace(/'/g, "")]);
  return (r) => {
    let v = r[campo];
    for (const [op, k] of passos) {
      v = v && typeof v === "object" ? v[k] : void 0;
      if (v === void 0) return void 0;
      if (op === "->>") v = v === null ? void 0 : typeof v === "string" ? v : JSON.stringify(v);
    }
    return passos.length ? v : v ?? void 0;
  };
}
function condSql(texto2, vals) {
  const partes = texto2.split(/\s+AND\s+/i).map((parte) => {
    const p = parte.trim();
    let x = /^(.+?)\s+IS\s+(NOT\s+)?NULL$/i.exec(p);
    if (x) {
      const e = expressao(x[1], vals);
      const nao = !!x[2];
      return (r) => e(r) === void 0 !== nao;
    }
    x = /^(.+?)\s+IN\s*\((.+)\)$/i.exec(p);
    if (x) {
      const e = expressao(x[1], vals);
      const ls = x[2].split(",").map((y) => expressao(y, vals));
      return (r) => ls.some((l) => l(r) === e(r));
    }
    x = /^(.+?)\s*=\s*ANY\s*\((.+)\)$/i.exec(p);
    if (x) {
      const e = expressao(x[1], vals);
      const l = expressao(x[2], vals);
      return (r) => l(r).includes(e(r));
    }
    x = /^(.+?)\s*=\s*(.+)$/i.exec(p);
    if (!x) throw naoEntendi(p);
    const a = expressao(x[1], vals);
    const b = expressao(x[2], vals);
    return (r) => a(r) !== void 0 && a(r) === b(r);
  });
  return (r) => partes.every((f) => f(r));
}
var copia = (v) => v === void 0 ? null : v instanceof Decimal2 ? v : structuredClone(v);
function consultaSql(leitor, { texto: texto2, vals }) {
  const t = texto2.replace(/\s+/g, " ").trim().replace(/ FOR UPDATE$/i, "");
  const x = /^SELECT (.+?) FROM "(\w+)"(?: WHERE (.+?))?(?: ORDER BY "?(\w+)"?( DESC| ASC)?)?(?: LIMIT (\d+))?$/i.exec(t);
  if (!x) throw naoEntendi(t);
  const cols = x[1].split(/\s*,\s*/).map((c) => {
    const [, e, , n2] = /^(.+?)(\s+AS\s+"?(\w+)"?)?$/i.exec(c);
    return [n2 ?? e.replace(/"/g, ""), expressao(e, vals)];
  });
  let ls = [...leitor.tabela(x[2]).values()];
  if (x[3]) ls = ls.filter(condSql(x[3], vals));
  if (x[4]) ls.sort((a, b) => comparar(a[x[4]], b[x[4]]) * (/DESC/i.test(x[5] ?? "") ? -1 : 1));
  if (x[6]) ls = ls.slice(0, Number(x[6]));
  return ls.map((r) => Object.fromEntries(cols.map(([n2, e]) => [n2, copia(e(r))])));
}
function executarSql(esc, { texto: texto2, vals }) {
  const t = texto2.replace(/\s+/g, " ").trim();
  if (/^SELECT pg_advisory_xact_lock\(\d+\)$/i.test(t)) return 0;
  let x = /^TRUNCATE (.+?)( CASCADE)?;?$/i.exec(t);
  if (x) {
    const alvo = new Set(x[1].split(",").map((s2) => s2.trim().replace(/"/g, "")));
    for (let mudou = true; mudou; ) {
      mudou = false;
      for (const o of ESQUEMA) if (!alvo.has(o.name) && o.fields.some((f) => f.relationFromFields?.length && alvo.has(f.type))) {
        alvo.add(o.name);
        mudou = true;
      }
    }
    for (const n2 of alvo) esc.mexer(n2).clear();
    return 0;
  }
  x = /^UPDATE "(\w+)" SET (.+?)(?: WHERE (.+))?$/i.exec(t);
  if (!x) throw naoEntendi(t);
  const m = MODELOS[x[1]];
  const sets = x[2].split(/\s*,\s*/).map((s2) => {
    const [, c, e] = /^"?(\w+)"?\s*=\s*(.+)$/.exec(s2);
    return [c, expressao(e, vals)];
  });
  const ls = [...esc.tabela(m.name).values()].filter(x[3] ? condSql(x[3], vals) : () => true);
  for (const r of ls) esc.mudar(m, r, { ...Object.fromEntries(m.fields.filter((f) => f.isUpdatedAt).map((f) => [f.name, r[f.name]])), ...Object.fromEntries(sets.map(([c, e]) => [c, e(r)])) });
  return ls.length;
}
function umOuErro(r, m) {
  if (!r) throw erro("P2025", `${m.name} não encontrado`, { modelName: m.name });
  return r;
}
function agregar(ls, a) {
  const out = {};
  if (a._count === true) out._count = ls.length;
  else if (a._count) out._count = Object.fromEntries(Object.keys(a._count).map((c) => [c, c === "_all" ? ls.length : ls.filter((r) => r[c] != null).length]));
  const contas = { _sum: (vs) => vs.reduce((x, y) => x instanceof Decimal2 ? x.plus(y) : x + y), _max: (vs) => vs.reduce((x, y) => comparar(x, y) >= 0 ? x : y), _min: (vs) => vs.reduce((x, y) => comparar(x, y) <= 0 ? x : y) };
  for (const [op, f] of Object.entries(contas)) {
    if (!a[op]) continue;
    out[op] = {};
    for (const c of Object.keys(a[op])) {
      const vs = ls.map((r) => r[c]).filter((v) => v != null);
      out[op][c] = vs.length ? f(vs) : null;
    }
  }
  return out;
}
var LER = { findMany: (l, m, a = {}) => l.achar(m, a).map((r) => l.projetar(m, r, a)), findFirst: (l, m, a = {}) => {
  const r = l.achar(m, { ...a, take: 1 })[0];
  return r ? l.projetar(m, r, a) : null;
}, findUnique: (l, m, a) => LER.findFirst(l, m, a), findFirstOrThrow: (l, m, a) => umOuErro(LER.findFirst(l, m, a), m), findUniqueOrThrow: (l, m, a) => umOuErro(LER.findFirst(l, m, a), m), count: (l, m, a = {}) => l.achar(m, { where: a.where, take: a.take, skip: a.skip }).length, aggregate: (l, m, a) => agregar(l.achar(m, { where: a.where, orderBy: a.orderBy, take: a.take, skip: a.skip }), a), groupBy: (l, m, a) => {
  const g = /* @__PURE__ */ new Map();
  for (const r of l.achar(m, { where: a.where })) {
    const k = JSON.stringify(a.by.map((c) => r[c]));
    if (!g.has(k)) g.set(k, []);
    g.get(k).push(r);
  }
  return [...g.values()].map((ls) => ({ ...Object.fromEntries(a.by.map((c) => [c, sai(m.campos[c], ls[0][c])])), ...agregar(ls, a) }));
} };
var GRAVAR = { create: (e, m, a) => e.projetar(m, e.criar(m, a.data), a), createMany: (e, m, a) => {
  let n2 = 0;
  for (const d of lista(a.data)) {
    try {
      e.criar(m, d);
      n2++;
    } catch (x) {
      if (!(a.skipDuplicates && x.code === "P2002")) throw x;
    }
  }
  return { count: n2 };
}, update: (e, m, a) => e.projetar(m, e.mudar(m, umOuErro(e.achar(m, { where: a.where })[0], m), a.data), a), updateMany: (e, m, a) => {
  const ls = e.achar(m, { where: a.where });
  for (const r of ls) e.mudar(m, r, a.data);
  return { count: ls.length };
}, upsert: (e, m, a) => {
  const r = e.achar(m, { where: a.where })[0];
  return e.projetar(m, r ? e.mudar(m, r, a.update) : e.criar(m, a.create), a);
}, delete: (e, m, a) => {
  const r = umOuErro(e.achar(m, { where: a.where })[0], m);
  const out = e.projetar(m, r, a);
  e.apagar(m, r);
  return out;
}, deleteMany: (e, m, a = {}) => {
  const ls = e.achar(m, { where: a.where });
  for (const r of ls) if (e.tabela(m.name).has(r[pk(m)])) e.apagar(m, r);
  return { count: ls.length };
} };
function preguicosa(rodar) {
  let p;
  const ir = () => p ??= Promise.resolve().then(() => rodar(null));
  return { then: (a, b) => ir().then(a, b), catch: (b) => ir().catch(b), finally: (f) => ir().finally(f), [Symbol.toStringTag]: "PrismaPromise", _em: rodar };
}
var texto = (v) => v instanceof Decimal2 ? v.toString() : v instanceof Date ? v.toISOString() : v;
var gravarLinha = (m, r) => Object.fromEntries(m.fields.filter((f) => f.kind !== "object").map((f) => [f.name, texto(r[f.name])]));
var lerLinha = (m, x) => Object.fromEntries(m.fields.filter((f) => f.kind !== "object").map((f) => [f.name, x[f.name] === void 0 ? padrao(f) : entra(f, x[f.name])]));
var lerTudo = (g) => new Map(ESQUEMA.map((m) => [m.name, new Map((g?.[m.name] ?? []).map((x) => lerLinha(m, x)).map((r) => [r[pk(m)], r]))]));
var gravarTudo = (estado, nomes2) => Object.fromEntries(nomes2.map((n2) => [n2, [...estado.get(n2).values()].map((r) => gravarLinha(MODELOS[n2], r))]));
function validarCopia(g) {
  const ruim = (t) => {
    throw new Error(`cópia incompleta ou estragada (${t}); nada foi trocado`);
  };
  for (const m of ESQUEMA) {
    if (!Array.isArray(g?.[m.name])) ruim(m.name);
    const chaves = [[pk(m)], ...m.fields.filter((f) => f.isUnique).map((f) => [f.name]), ...m.uniqueFields ?? []];
    const vistas = chaves.map(() => /* @__PURE__ */ new Set());
    for (const x of g[m.name]) {
      if (typeof x?.[pk(m)] !== "string" || !x[pk(m)]) ruim(`${m.name} sem identificação`);
      for (const f of m.fields) if (f.kind !== "object" && f.isRequired && !f.hasDefaultValue && !f.isUpdatedAt && !f.isList && x[f.name] == null) ruim(`${m.name}.${f.name}`);
      chaves.forEach((c, i) => {
        if (c.some((k2) => x[k2] == null)) return;
        const k = JSON.stringify(c.map((y) => x[y]));
        if (vistas[i].has(k)) ruim(`${m.name} repetida`);
        vistas[i].add(k);
      });
    }
  }
  for (const m of ESQUEMA) for (const f of m.fields) {
    if (f.kind !== "object" || !f.relationFromFields?.length) continue;
    const ids = new Set(g[f.type].map((x) => x[f.relationToFields[0]]));
    if (g[m.name].some((x) => x[f.relationFromFields[0]] != null && !ids.has(x[f.relationFromFields[0]]))) ruim(`${m.name} sem ${f.type}`);
  }
  if (g.Configuracao.length !== 1) ruim("sem banca base");
}
function criarBanco(op = {}) {
  let estado = lerTudo(null);
  let pronto = null;
  const carregar2 = () => pronto ??= (async () => {
    const g = await op.carregar?.() ?? null;
    if (g) estado = lerTudo(g);
  })().catch((e) => {
    pronto = null;
    throw e;
  });
  const oficializar = async (esc) => {
    if (!esc.mexidas.size) return;
    await op.guardar?.(gravarTudo(esc.estado, [...esc.mexidas]));
    estado = esc.estado;
  };
  let fila = Promise.resolve();
  const naFila = (fn) => {
    const r = fila.then(fn, fn);
    fila = r.catch(() => {
    });
    return r;
  };
  const acao = (ehLer, fn) => preguicosa(async (esc) => {
    if (esc) return fn(esc);
    await carregar2();
    if (ehLer) return fn(new Leitor(estado));
    return naFila(async () => {
      const e = new Escritor(estado);
      const r = fn(e);
      await oficializar(e);
      return r;
    });
  });
  function cliente(escFixo) {
    const c = {};
    const roda = (ehLer, fn) => escFixo ? preguicosa(async () => {
      if (escFixo.fim) throw erro("P2028", "Transaction already closed");
      return fn(escFixo);
    }) : acao(ehLer, fn);
    for (const m of Object.values(MODELOS)) {
      const d = c[chaveModelo(m.name)] = {};
      for (const [n2, f] of Object.entries(LER)) d[n2] = (a) => roda(true, (l) => f(l, m, a));
      for (const [n2, f] of Object.entries(GRAVAR)) d[n2] = (a) => roda(false, (e) => f(e, m, a));
    }
    const monta = (s2, v) => s2 instanceof Sql ? achatar(s2.strings, s2.values) : achatar([...s2], v);
    c.$queryRaw = (s2, ...v) => roda(true, (l) => consultaSql(l, monta(s2, v)));
    c.$executeRaw = (s2, ...v) => roda(false, (e) => executarSql(e, monta(s2, v)));
    c.$queryRawUnsafe = (t, ...vals) => roda(true, (l) => consultaSql(l, { texto: t, vals }));
    c.$executeRawUnsafe = (t, ...vals) => roda(false, (e) => executarSql(e, { texto: t, vals }));
    c.$on = () => {
    };
    c.$connect = async () => {
    };
    c.$disconnect = async () => {
    };
    if (!escFixo) c.$transaction = async (o, { timeout = 5e3 } = {}) => {
      await carregar2();
      return naFila(async () => {
        const esc = new Escritor(estado);
        if (Array.isArray(o)) {
          const out = [];
          for (const p of o) out.push(await p._em(esc));
          await oficializar(esc);
          return out;
        }
        let relogio;
        try {
          const limite = new Promise((_, rej) => relogio = setTimeout(() => rej(erro("P2028", "Transaction already closed: expired transaction")), timeout));
          const r = await Promise.race([o(cliente(esc)), limite]);
          esc.fim = true;
          await oficializar(esc);
          return r;
        } finally {
          esc.fim = true;
          clearTimeout(relogio);
        }
      });
    };
    return c;
  }
  const db = cliente(null);
  db.$exportar = async () => {
    await carregar2();
    return gravarTudo(estado, TODAS);
  };
  db.$importar = async (g, vazio = false) => {
    if (!vazio) validarCopia(g);
    const novo = lerTudo(g);
    await carregar2().catch(() => {
    });
    return naFila(async () => {
      await op.guardar?.(gravarTudo(novo, TODAS));
      estado = novo;
      pronto = Promise.resolve();
    });
  };
  return db;
}
var abrir = () => new Promise((ok, erro2) => {
  const r = indexedDB.open("banca-local", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("tabelas");
  r.onsuccess = () => ok(r.result);
  r.onerror = () => erro2(r.error ?? new Error("O navegador não abriu o banco local."));
});
async function carregar() {
  const d = await abrir();
  try {
    return await new Promise((ok, erro2) => {
      const out = {};
      const c = d.transaction("tabelas").objectStore("tabelas").openCursor();
      c.onsuccess = () => {
        if (!c.result) return ok(out);
        out[c.result.key] = c.result.value;
        c.result.continue();
      };
      c.onerror = () => erro2(c.error);
    });
  } finally {
    d.close();
  }
}
async function guardar(tabelas) {
  const d = await abrir();
  try {
    await new Promise((ok, erro2) => {
      const t = d.transaction("tabelas", "readwrite", { durability: "strict" });
      for (const [n2, v] of Object.entries(tabelas)) t.objectStore("tabelas").put(v, n2);
      t.oncomplete = () => ok();
      t.onabort = t.onerror = () => erro2(t.error ?? new Error("O navegador não gravou o banco local."));
    });
  } finally {
    d.close();
  }
}
var lerCru = carregar;
var prisma = criarBanco({ carregar, guardar });
init_define_process_env();
var NextRequest = class extends Request {
  get nextUrl() {
    return new URL(this.url);
  }
};
var NextResponse = { json: (dados, init) => Response.json(dados ?? null, init) };
var route_exports = {};
__export(route_exports, { GET: () => GET, dynamic: () => dynamic });
init_define_process_env();
init_define_process_env();
var CODIGOS_CONEXAO = /* @__PURE__ */ new Set(["P1001", "P1002", "P1008", "P1017", "P2024"]);
function ehErroDeConexao(e) {
  const x = e;
  if (!x || typeof x !== "object") return false;
  if (typeof x.code === "string" && CODIGOS_CONEXAO.has(x.code)) return true;
  return x.name === "PrismaClientInitializationError" && /can't reach database server|connection/i.test(String(x.message ?? ""));
}
function motivoDoErro(e) {
  if (!(e instanceof Error)) return "erro desconhecido";
  const code = e.code;
  const tipo = typeof code === "string" && /^P\d{4}$/.test(code) ? code : e.name || "Error";
  const linha2 = (e.message.split("\n").map((l) => l.trim()).find((l) => l && !/^Invalid .*invocation:?$/.test(l)) ?? "").replace(/postgres(?:ql)?:\/\/\S+/gi, "[banco]").replace(/(credentials for |for user )[`"']?[^`"'\s]+[`"']?/gi, "$1[usuário]").replace(/`?[\w.-]+\.(?:prisma\.io|vercel-storage\.com|neon\.tech|supabase\.co)(?::\d+)?`?/gi, "[banco]");
  return `${tipo}: ${linha2}`.slice(0, 200);
}
function respostaDoErro(e, oQue = "Erro interno") {
  if (ehErroDeConexao(e)) return { status: 503, error: `Banco indisponível agora (${motivoDoErro(e)}). Nada foi gravado: tente de novo em 1 minuto.` };
  return { status: 500, error: `${oQue} (${motivoDoErro(e)}).` };
}
function jsonDoErro(e, oQue) {
  console.error(`${oQue}:`, e);
  const r = respostaDoErro(e, oQue);
  return Response.json({ error: r.error }, { status: r.status });
}
async function comRetentativa(fn, esperas = [300, 800]) {
  for (let i = 0; ; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i >= esperas.length || !ehErroDeConexao(e)) throw e;
      await new Promise((r) => setTimeout(r, esperas[i]));
    }
  }
}
init_define_process_env();
var GRAVACOES = /* @__PURE__ */ new Set(["create", "createMany", "update", "updateMany", "upsert", "delete", "deleteMany"]);
function memoConfig(db) {
  let linha2 = null;
  const original = db.configuracao;
  const configuracao = new Proxy(original, { get(alvo, prop, rec) {
    const v = Reflect.get(alvo, prop, rec);
    if (typeof v !== "function") return v;
    if (prop === "findUnique") {
      return async (a) => {
        if (a?.where?.id !== "singleton" || a.include || Object.keys(a.where).length !== 1 || a.select && Object.values(a.select).some((x) => x !== true)) return v.call(alvo, a);
        linha2 ??= v.call(alvo, { where: { id: "singleton" } }).catch((e) => {
          linha2 = null;
          throw e;
        });
        const l = await linha2;
        if (!l) return null;
        return a.select ? Object.fromEntries(Object.keys(a.select).map((k) => [k, l[k]])) : { ...l };
      };
    }
    if (GRAVACOES.has(String(prop))) return (...args) => {
      linha2 = null;
      return v.apply(alvo, args);
    };
    return v.bind(alvo);
  } });
  return new Proxy(db, { get(alvo, prop, rec) {
    if (prop === "configuracao") return configuracao;
    const v = Reflect.get(alvo, prop, rec);
    return typeof v === "function" && typeof prop === "string" && prop.startsWith("$") ? v.bind(alvo) : v;
  } });
}
init_define_process_env();
init_define_process_env();
var URL_CMC = "https://api.coinmarketcap.com/data-api/v3/tools/price-conversion?amount=1&id=2781&convert_id=2783";
var URL_AWESOME = "https://economia.awesomeapi.com.br/json/last/USD-BRL";
var TIMEOUT_FONTE_MS = 5e3;
var TTL_MS = 30 * 6e4;
var TTL_DESATUALIZADA_MS = 6e4;
var valorValido = (v) => {
  const n2 = typeof v === "string" ? Number(v) : typeof v === "number" ? v : NaN;
  return Number.isFinite(n2) && n2 > 0.5 && n2 < 100 ? n2 : null;
};
function parseCmc(json2) {
  const quote = json2?.data?.quote;
  const q = Array.isArray(quote) ? quote.find((x) => x?.symbol === "BRL") : void 0;
  const v = valorValido(q?.price);
  if (v == null) return null;
  const t = Number(q?.lastUpdated);
  return { valor: Math.round(v * 1e6) / 1e6, referencia: Number.isFinite(t) && t > 0 ? new Date(t).toISOString() : "" };
}
function parseAwesome(json2) {
  const q = json2?.USDBRL;
  const valor2 = valorValido(q?.bid);
  if (valor2 == null) return null;
  return { valor: valor2, referencia: String(q?.create_date ?? "") };
}
function parsePtax(json2) {
  const lista2 = json2?.value;
  if (!Array.isArray(lista2)) return null;
  const validos = lista2.filter((b2) => valorValido(b2.cotacaoVenda) != null);
  const fechamentos = validos.filter((b2) => b2.tipoBoletim === "Fechamento");
  const b = fechamentos.at(-1) ?? validos.at(-1);
  if (!b) return null;
  return { valor: valorValido(b.cotacaoVenda), referencia: String(b.dataHoraCotacao ?? "") };
}
function dataSaoPaulo(d) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(d).map((x) => [x.type, x.value]));
  return `${p.month}-${p.day}-${p.year}`;
}
function urlPtax(agora) {
  const ini = dataSaoPaulo(new Date(agora.getTime() - 7 * 24 * 36e5));
  const fim = dataSaoPaulo(agora);
  return `https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoMoedaPeriodo(moeda=@moeda,dataInicial=@dataInicial,dataFinalCotacao=@dataFinalCotacao)?@moeda='USD'&@dataInicial='${ini}'&@dataFinalCotacao='${fim}'&$format=json&$select=cotacaoVenda,dataHoraCotacao,tipoBoletim`;
}
function criarServicoCotacao(deps) {
  let cache = null;
  let emAndamento = null;
  const fontes = [{ fonte: "CMC", url: () => URL_CMC, parse: parseCmc }, { fonte: "AWESOME", url: () => URL_AWESOME, parse: parseAwesome }, { fonte: "PTAX", url: () => urlPtax(deps.agora()), parse: parsePtax }];
  async function buscar() {
    for (const f of fontes) {
      let leitura = null;
      try {
        leitura = f.parse(await deps.buscarJson(f.url(), TIMEOUT_FONTE_MS));
      } catch (e) {
        console.warn(`[cotacao] ${f.fonte} falhou:`, e?.message ?? e);
      }
      if (!leitura) continue;
      const agora = deps.agora();
      const res2 = { valor: leitura.valor, fonte: f.fonte, obtidaEm: agora, referencia: leitura.referencia, desatualizada: false };
      try {
        const ultima3 = await deps.ultimaSalva();
        if (!ultima3 || agora.getTime() - ultima3.obtidaEm.getTime() >= TTL_MS) {
          await deps.salvar({ valor: res2.valor, fonte: res2.fonte, obtidaEm: agora });
        }
      } catch (e) {
        console.warn("[cotacao] não consegui gravar no banco:", e?.message ?? e);
      }
      cache = { res: res2, expira: agora.getTime() + TTL_MS };
      return res2;
    }
    const ultima2 = await deps.ultimaSalva().catch((e) => {
      console.warn("[cotacao] não consegui ler o último valor salvo:", e?.message ?? e);
      return null;
    });
    if (!ultima2) return null;
    const res = { valor: ultima2.valor, fonte: ultima2.fonte, obtidaEm: ultima2.obtidaEm, desatualizada: true };
    cache = { res, expira: deps.agora().getTime() + TTL_DESATUALIZADA_MS };
    return res;
  }
  return async function obterCotacao2() {
    if (cache && deps.agora().getTime() < cache.expira) return cache.res;
    emAndamento ??= buscar().finally(() => {
      emAndamento = null;
    });
    return emAndamento;
  };
}
async function buscarJson(url, timeoutMs) {
  const r = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(timeoutMs), headers: { accept: "application/json" } });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}
var obterCotacao = criarServicoCotacao({ agora: () => /* @__PURE__ */ new Date(), buscarJson, ultimaSalva: async () => {
  const c = await prisma.cotacao.findFirst({ where: { moeda: "USD" }, orderBy: { obtidaEm: "desc" } });
  return c ? { valor: Number(c.valor), fonte: c.fonte, obtidaEm: c.obtidaEm } : null;
}, salvar: async (c) => {
  await prisma.cotacao.create({ data: { moeda: "USD", valor: c.valor, fonte: c.fonte, obtidaEm: c.obtidaEm } });
} });
init_define_process_env();
init_define_process_env();
var centavos = (x) => Math.sign(x) * Math.round(Number((Math.abs(x) * 100).toPrecision(15)));
function arred(x) {
  const r = centavos(x) / 100;
  return r === 0 ? 0 : r;
}
var soma = (xs) => arred(xs.reduce((a, b) => a + centavos(b), 0) / 100);
function paraBrl(valor2, moeda, cotacao) {
  if (moeda === "BRL") return arred(valor2);
  if (cotacao == null || !(cotacao > 0)) throw new Error("Cotação USD→BRL obrigatória para valores em dólar.");
  return arred(valor2 * cotacao);
}
function retornoPadrao(resultado, stake, odd) {
  switch (resultado) {
    case "GREEN":
      return odd != null && odd > 0 ? arred(stake * odd) : null;
    case "RED":
      return 0;
    case "VOID":
      return arred(stake);
    case "CASHOUT":
      return null;
  }
}
function efeito(saldo, banco = 0, esperado = saldo) {
  return { saldo: arred(saldo), banco: arred(banco), esperado: arred(esperado) };
}
function efeitoMovimentacao(mov, ctx, aposta) {
  const v = mov.valor;
  if (!Number.isFinite(v)) throw new Error("Valor inválido.");
  if (mov.tipo !== "AJUSTE" && v < 0) throw new Error("Valor não pode ser negativo (só AJUSTE tem sinal).");
  const noSaldo = (x) => mov.aplicaNoSaldo === false ? 0 : x;
  switch (mov.tipo) {
    case "SALDO_INICIAL":
      return efeito(0, 0, v);
    case "DEPOSITO":
      return efeito(noSaldo(v), mov.atualizaBanco ? -paraBrl(v, ctx.moeda, mov.cotacao) : 0, v);
    case "SAQUE": {
      const recebidoNoBanco = mov.statusSaque === "RECEBIDO" && mov.atualizaBanco;
      const banco = recebidoNoBanco ? mov.valorRecebidoBrl ?? paraBrl(v, ctx.moeda, mov.cotacao) : 0;
      return efeito(noSaldo(-v), banco, -v);
    }
    case "APOSTA": {
      const x = mov.freebet ? 0 : -v;
      return efeito(noSaldo(x), 0, x);
    }
    case "RESULTADO": {
      if (!aposta) throw new Error("RESULTADO precisa da aposta correspondente.");
      const x = aposta.freebet ? Math.max(0, v - aposta.valor) : v;
      return efeito(noSaldo(x), 0, x);
    }
    case "BONUS":
      return efeito(noSaldo(v), 0, v);
    case "AJUSTE":
      return efeito(noSaldo(v), 0, v);
    case "TRANSF_SAIDA":
      return efeito(noSaldo(-v), 0, -v);
    case "TRANSF_ENTRADA":
      return efeito(noSaldo(v), 0, v);
  }
}
function somarEfeitos(efeitos) {
  return { saldo: soma(efeitos.map((e) => e.saldo)), banco: soma(efeitos.map((e) => e.banco)), esperado: soma(efeitos.map((e) => e.esperado)) };
}
function desfazer(e) {
  return efeito(-e.saldo, -e.banco, -e.esperado);
}
function diferencaEdicao(antiga, nova, ctx, apostaAntiga, apostaNova) {
  return somarEfeitos([desfazer(efeitoMovimentacao(antiga, ctx, apostaAntiga)), efeitoMovimentacao(nova, ctx, apostaNova ?? apostaAntiga)]);
}
function efeitoApostaComResultado(aposta, resultado, ctx) {
  const efs = [efeitoMovimentacao(aposta, ctx)];
  if (resultado) efs.push(efeitoMovimentacao(resultado, ctx, aposta));
  return somarEfeitos(efs);
}
function metricasCasa(movs, saldoAtual, ctx) {
  const porTipo = (t) => movs.filter((m) => m.tipo === t);
  const valores = (ms2) => soma(ms2.map((m) => m.valor));
  const apostas = new Map(porTipo("APOSTA").filter((a) => a.id).map((a) => [a.id, a]));
  const resolvidas = new Set(porTipo("RESULTADO").map((r) => r.apostaId).filter(Boolean));
  const resolvida = (a) => !!a.id && resolvidas.has(a.id);
  const emJogo = (a) => !resolvida(a) && !a.semResultado;
  const aConferirLista = porTipo("APOSTA").filter((a) => !resolvida(a) && a.semResultado);
  const esperados = [];
  const efeitosResultado = [];
  for (const m of movs) {
    let aposta;
    if (m.tipo === "RESULTADO") {
      aposta = m.apostaId ? apostas.get(m.apostaId) : void 0;
      if (!aposta) throw new Error(`RESULTADO ${m.id ?? ""} sem a aposta correspondente.`);
    }
    const e = efeitoMovimentacao(m, ctx, aposta);
    esperados.push(e.esperado);
    if (m.tipo === "RESULTADO") efeitosResultado.push(e.esperado);
  }
  const apostasNaoFreebet = porTipo("APOSTA").filter((a) => !a.freebet);
  const stakeResolvidas = valores(apostasNaoFreebet.filter(resolvida));
  const pendentes = valores(apostasNaoFreebet.filter(emJogo));
  const abertas = porTipo("APOSTA").filter(emJogo).length;
  const abertasFreebet = porTipo("APOSTA").filter((a) => a.freebet && emJogo(a)).length;
  const saques = porTipo("SAQUE");
  const saldoInicial = valores(porTipo("SALDO_INICIAL"));
  const depositado = valores(porTipo("DEPOSITO"));
  const sacado = valores(saques);
  const esperado = soma(esperados);
  const transferidoEntrada = valores(porTipo("TRANSF_ENTRADA"));
  const transferidoSaida = valores(porTipo("TRANSF_SAIDA"));
  return { saldoAtual: arred(saldoAtual), saldoInicial, depositado, sacado, transferidoEntrada, transferidoSaida, emTransito: valores(saques.filter((s2) => s2.statusSaque !== "RECEBIDO")), pendentes, abertas, abertasFreebet, aConferir: aConferirLista.length, aConferirValor: valores(aConferirLista.filter((a) => !a.freebet)), bonus: valores(porTipo("BONUS")), ajustes: valores(porTipo("AJUSTE")), apostado: valores(apostasNaoFreebet), retornos: soma(efeitosResultado), lucroApostas: soma([...efeitosResultado, -stakeResolvidas]), lucroTotal: soma([esperado, sacado, pendentes, transferidoSaida, -depositado, -saldoInicial, -transferidoEntrada]), esperado, divergencia: soma([saldoAtual, -esperado]) };
}
function metricasGlobais(casas, p) {
  const conv = (v, moeda) => paraBrl(v, moeda, p.cotacaoUsd);
  const totalEmCasas = soma(casas.map((c) => conv(c.saldoAtual, c.moeda)));
  const pendCalc = soma(casas.map((c) => conv(c.pendentes, c.moeda)));
  const transCalc = soma(casas.map((c) => conv(c.emTransito, c.moeda)));
  const apostasPendentes = { total: pendCalc, calculado: pendCalc, legado: arred(p.legadoApostas) };
  const saquesEmTransito = { total: p.incluirSaquesEmTransito ? soma([transCalc, p.legadoSaques]) : 0, calculado: transCalc, legado: arred(p.legadoSaques) };
  return { totalEmCasas, saldoBanco: arred(p.saldoBanco), apostasPendentes, saquesEmTransito, patrimonioTotal: soma([totalEmCasas, p.saldoBanco, apostasPendentes.total, saquesEmTransito.total]), lembreteLegadoApostas: false, lembreteLegadoSaques: false };
}
init_define_process_env();
init_define_process_env();
var ordemCarteira = (nome2) => /^p2p\b/i.test(nome2) ? 0 : /phantom/i.test(nome2) ? 1 : null;
var metricasDaCarteira = (casa, m) => casa.moeda === "USD" && ordemCarteira(casa.nome) != null ? { ...m, esperado: m.saldoAtual, divergencia: 0 } : m;
var CENTAVO = 0.05;
var JANELA_PERNA_MS = 36 * 36e5;
var folgaTaxa = (ps) => ps.reduce((s2, p) => s2 + Math.max(1, Math.abs(p.valor) * 5e-3), 0);
function explicarDelta(delta, candidatas) {
  if (Math.abs(delta) <= CENTAVO) return { pernas: [], taxa: arred(delta) };
  const c = [...candidatas].sort((a, b) => b.quando.getTime() - a.quando.getTime()).slice(0, 14);
  let melhor = null;
  for (let mask = 1; mask < 1 << c.length; mask++) {
    const ps = c.filter((_, i) => mask & 1 << i);
    const taxa = arred(delta - soma(ps.map((p) => p.valor)));
    const exato = Math.abs(taxa) <= CENTAVO;
    if (!exato && Math.abs(taxa) > folgaTaxa(ps)) continue;
    const chave = [exato ? 0 : 1, ps.length, Math.abs(taxa)];
    const m = melhor?.chave;
    if (!m || (chave[0] - m[0] || chave[1] - m[1] || chave[2] - m[2]) < 0) melhor = { r: { pernas: ps, taxa }, chave };
  }
  return melhor?.r ?? null;
}
function conferirCarteiras(carteiras, pernas) {
  const porFoto = new Map(carteiras.map((c) => [c.id, /* @__PURE__ */ new Map()]));
  const usadas = /* @__PURE__ */ new Set();
  const passos = carteiras.flatMap((c, ordem2) => c.fotos.slice(1).map((f, k) => ({ c, ordem: ordem2, prev: c.fotos[k], f })));
  passos.sort((a, b) => a.f.data.getTime() - b.f.data.getTime() || a.ordem - b.ordem);
  for (const { c, prev, f } of passos) {
    const delta = arred(f.total - prev.total - c.fatos(prev.data, f.data));
    const cand = pernas.filter((p) => !usadas.has(p.id) && p.quando <= f.data && p.quando.getTime() > prev.data.getTime() - JANELA_PERNA_MS);
    const r = explicarDelta(delta, cand);
    porFoto.get(c.id).set(f.data.getTime(), r);
    r?.pernas.forEach((p) => usadas.add(p.id));
  }
  return { porFoto, livres: pernas.filter((p) => !usadas.has(p.id) && !p.banco) };
}
init_define_process_env();
var ligada = (nome2) => define_process_env_default[nome2] === "1";
var bancoAutomatico = () => ligada("BANCO_AUTOMATICO");
var saquesEmTransitoNoPatrimonio = () => ligada("SAQUES_EM_TRANSITO");
var escolherOrigem = () => ligada("ESCOLHER_ORIGEM");
var origemP2P = () => define_process_env_default.ORIGEM_P2P !== "0";
var leituraIncremental = () => define_process_env_default.LEITURA_INCREMENTAL !== "0";
init_define_process_env();
var randomUUID = () => crypto.randomUUID();
var ErroMovimentacao = class extends Error {
  constructor(status, mensagem) {
    super(mensagem);
    this.status = status;
  }
};
var num2 = (d) => d == null ? null : Number(d);
function paraMov(r) {
  return { id: r.id, tipo: r.tipo, valor: Number(r.valor), cotacao: num2(r.cotacao), odd: num2(r.odd), freebet: r.freebet, apostaId: r.apostaId, resultado: r.resultado, statusSaque: r.statusSaque, valorRecebidoBrl: num2(r.valorRecebidoBrl), atualizaBanco: r.atualizaBanco, aplicaNoSaldo: r.aplicaNoSaldo, ...r.fechadaSemResultadoEm ? { semResultado: true } : {} };
}
function serializar(r) {
  return { ...r, valor: Number(r.valor), cotacao: num2(r.cotacao), odd: num2(r.odd), valorRecebidoBrl: num2(r.valorRecebidoBrl) };
}
var dataZ = external_exports.coerce.date();
var textoZ = external_exports.string().trim().max(500).optional().nullable();
var base = { valor: external_exports.number().finite(), data: dataZ.optional(), cotacao: external_exports.number().positive().optional().nullable(), descricao: textoZ };
var resultadoZ = external_exports.enum(["GREEN", "RED", "VOID", "CASHOUT"]);
var criarSchema = external_exports.discriminatedUnion("tipo", [external_exports.object({ tipo: external_exports.literal("SALDO_INICIAL"), ...base }).strict(), external_exports.object({ tipo: external_exports.literal("DEPOSITO"), ...base, atualizaBanco: external_exports.boolean().default(true) }).strict(), external_exports.object({ tipo: external_exports.literal("SAQUE"), ...base, atualizaBanco: external_exports.boolean().default(true), statusSaque: external_exports.enum(["SOLICITADO", "RECEBIDO"]).default("SOLICITADO"), valorRecebidoBrl: external_exports.number().finite().nonnegative().optional().nullable(), recebidoEm: dataZ.optional() }).strict(), external_exports.object({ tipo: external_exports.literal("APOSTA"), ...base, odd: external_exports.number().positive().optional().nullable(), freebet: external_exports.boolean().default(false) }).strict(), external_exports.object({ tipo: external_exports.literal("RESULTADO"), ...base, valor: external_exports.number().finite().optional(), apostaId: external_exports.string().min(1), resultado: resultadoZ }).strict(), external_exports.object({ tipo: external_exports.literal("BONUS"), ...base, aplicaNoSaldo: external_exports.boolean().default(true) }).strict(), external_exports.object({ tipo: external_exports.literal("AJUSTE"), ...base, aplicaNoSaldo: external_exports.boolean().default(true) }).strict()]);
var editarSchema = external_exports.object({ valor: external_exports.number().finite(), data: dataZ, cotacao: external_exports.number().positive().nullable(), descricao: textoZ, odd: external_exports.number().positive().nullable(), freebet: external_exports.boolean(), resultado: resultadoZ, statusSaque: external_exports.enum(["SOLICITADO", "RECEBIDO"]), valorRecebidoBrl: external_exports.number().finite().nonnegative().nullable(), recebidoEm: dataZ.nullable(), atualizaBanco: external_exports.boolean(), aplicaNoSaldo: external_exports.boolean() }).partial().strict();
var CAMPOS_POR_TIPO = { SALDO_INICIAL: [], DEPOSITO: ["atualizaBanco"], SAQUE: ["atualizaBanco", "statusSaque", "valorRecebidoBrl", "recebidoEm"], APOSTA: ["odd", "freebet"], RESULTADO: ["resultado"], BONUS: ["aplicaNoSaldo"], AJUSTE: ["aplicaNoSaldo"], TRANSF_SAIDA: [], TRANSF_ENTRADA: [] };
var CAMPOS_COMUNS = ["valor", "data", "cotacao", "descricao"];
var transferenciaSchema = external_exports.object({ origemId: external_exports.string().min(1), destinoId: external_exports.string().min(1), valorOrigem: external_exports.number().finite(), valorDestino: external_exports.number().finite().optional().nullable(), cotacao: external_exports.number().positive().optional().nullable(), data: dataZ.optional(), descricao: textoZ }).strict();
var receberSchema = external_exports.object({ valorRecebidoBrl: external_exports.number().finite().nonnegative().optional(), recebidoEm: dataZ.optional(), atualizaBanco: external_exports.boolean().optional() }).strict();
function validar(schema, entrada2) {
  const r = schema.safeParse(entrada2);
  if (!r.success) {
    const msg = r.error.issues.map((i) => `${i.path.join(".") || "entrada"}: ${i.message}`).join("; ");
    throw new ErroMovimentacao(400, msg);
  }
  return r.data;
}
function conferirValor(tipo, valor2) {
  if (tipo === "AJUSTE") {
    if (valor2 === 0) throw new ErroMovimentacao(400, "Ajuste não pode ser zero.");
  } else if (tipo === "SALDO_INICIAL" || tipo === "RESULTADO") {
    if (valor2 < 0) throw new ErroMovimentacao(400, "Valor não pode ser negativo.");
  } else if (!(valor2 > 0)) {
    throw new ErroMovimentacao(400, "Valor deve ser maior que zero.");
  }
}
function erroRetorno(resultado) {
  return new ErroMovimentacao(400, resultado === "CASHOUT" ? "Informe o valor do cashout." : "Aposta sem odd: informe o valor retornado.");
}
function criarServicoMovimentacoes({ db, cotacaoAtual, bancoAutomatico: bancoAutomatico2 = bancoAutomatico }) {
  async function bloquearCasa(tx, casaId) {
    const linhas = await tx.$queryRaw`SELECT id FROM "Casa" WHERE id = ${casaId} FOR UPDATE`;
    if (linhas.length === 0) throw new ErroMovimentacao(404, "Casa não encontrada.");
    return tx.casa.findUniqueOrThrow({ where: { id: casaId }, select: { id: true, nome: true, moeda: true, saldoAtual: true } });
  }
  async function cotacaoPara(moeda, informada) {
    if (moeda === "BRL") return null;
    if (informada != null) return informada;
    const c = await cotacaoAtual();
    if (c == null) throw new ErroMovimentacao(503, "Cotação do dólar indisponível. Informe a cotação manualmente.");
    return c;
  }
  async function aplicar(tx, casa, ef, tipo, movimentacaoId, observacao, usuarioId, op = {}) {
    const atual = new Prisma.Decimal(String((await tx.casa.findUniqueOrThrow({ where: { id: casa.id }, select: { saldoAtual: true } })).saldoAtual));
    const somado = atual.plus(ef.saldo);
    const cortou = op.pararEmZero === true && somado.isNegative();
    const valorNovo = cortou ? new Prisma.Decimal(0) : somado;
    const diferenca = valorNovo.minus(atual);
    await tx.casa.update({ where: { id: casa.id }, data: { saldoAtual: valorNovo } });
    await tx.historico.create({ data: { casaId: casa.id, valorAnterior: atual, valorNovo, diferenca, tipo, observacao: cortou ? `${observacao} (parou em 0: o saldo da extensão era menor)` : observacao, movimentacaoId, usuarioId: usuarioId ?? null } });
    if (ef.banco !== 0 && bancoAutomatico2()) {
      await tx.configuracao.upsert({ where: { id: "singleton" }, create: { id: "singleton", saldoBanco: ef.banco }, update: { saldoBanco: { increment: ef.banco } } });
    }
  }
  const transacao = (fn) => db.$transaction(fn, { timeout: 15e3 });
  async function criar(casaId, entrada2, usuarioId) {
    const d = validar(criarSchema, entrada2);
    const cas = await db.casa.findUnique({ where: { id: casaId }, select: { moeda: true } });
    if (!cas) throw new ErroMovimentacao(404, "Casa não encontrada.");
    const cotacao = await cotacaoPara(cas.moeda, d.cotacao);
    return transacao(async (tx) => {
      const casa = await bloquearCasa(tx, casaId);
      if (casa.moeda !== cas.moeda) throw new ErroMovimentacao(409, "A moeda da casa mudou; tente de novo.");
      let valor2 = d.valor;
      let aposta = null;
      const extra = {};
      switch (d.tipo) {
        case "SALDO_INICIAL": {
          const existe = await tx.movimentacao.count({ where: { casaId, tipo: "SALDO_INICIAL" } });
          if (existe > 0) throw new ErroMovimentacao(409, "A casa já tem saldo inicial.");
          break;
        }
        case "DEPOSITO":
          extra.atualizaBanco = d.atualizaBanco;
          break;
        case "SAQUE":
          extra.atualizaBanco = d.atualizaBanco;
          extra.statusSaque = d.statusSaque;
          if (d.statusSaque === "RECEBIDO") extra.recebidoEm = d.recebidoEm ?? /* @__PURE__ */ new Date();
          break;
        case "APOSTA":
          extra.odd = d.odd ?? null;
          extra.freebet = d.freebet;
          break;
        case "RESULTADO": {
          aposta = await tx.movimentacao.findUnique({ where: { id: d.apostaId } });
          if (!aposta || aposta.tipo !== "APOSTA" || aposta.casaId !== casaId) throw new ErroMovimentacao(404, "Aposta não encontrada nesta casa.");
          const ja = await tx.movimentacao.count({ where: { apostaId: aposta.id } });
          if (ja > 0) throw new ErroMovimentacao(409, "Esta aposta já tem resultado.");
          if (valor2 == null) {
            const padrao2 = retornoPadrao(d.resultado, Number(aposta.valor), num2(aposta.odd));
            if (padrao2 == null) throw erroRetorno(d.resultado);
            valor2 = padrao2;
          }
          extra.apostaId = aposta.id;
          extra.resultado = d.resultado;
          break;
        }
        case "AJUSTE":
        case "BONUS":
          extra.aplicaNoSaldo = d.aplicaNoSaldo;
          break;
      }
      valor2 = arred(valor2);
      conferirValor(d.tipo, valor2);
      if (d.tipo === "SAQUE" && d.statusSaque === "RECEBIDO") {
        extra.valorRecebidoBrl = d.valorRecebidoBrl != null ? arred(d.valorRecebidoBrl) : paraBrl(valor2, casa.moeda, cotacao);
      }
      const mov = await tx.movimentacao.create({ data: { casaId, tipo: d.tipo, valor: valor2, data: d.data ?? /* @__PURE__ */ new Date(), cotacao, descricao: d.descricao ?? null, ...extra } });
      const ef = efeitoMovimentacao(paraMov(mov), { moeda: casa.moeda }, aposta ? paraMov(aposta) : null);
      await aplicar(tx, casa, ef, "MOVIMENTACAO", mov.id, `${d.tipo} criado`, usuarioId);
      return serializar(mov);
    });
  }
  async function listar(casaId) {
    const casa = await db.casa.findUnique({ where: { id: casaId }, select: { id: true, nome: true, moeda: true, saldoAtual: true } });
    if (!casa) throw new ErroMovimentacao(404, "Casa não encontrada.");
    const movs = await db.movimentacao.findMany({ where: { casaId }, orderBy: [{ data: "desc" }, { criadoEm: "desc" }] });
    const metricas = metricasDaCarteira(casa, metricasCasa(movs.map(paraMov), Number(casa.saldoAtual), { moeda: casa.moeda }));
    const tIds = movs.map((m) => m.transferenciaId).filter((x) => !!x);
    const outras = tIds.length ? await db.movimentacao.findMany({ where: { transferenciaId: { in: tIds }, NOT: { casaId } }, select: { transferenciaId: true, casa: { select: { id: true, nome: true } } } }) : [];
    const contraparte = new Map(outras.map((o) => [o.transferenciaId, o.casa]));
    return { casa: { ...casa, saldoAtual: Number(casa.saldoAtual) }, metricas, movimentacoes: movs.map((m) => ({ ...serializar(m), contraparte: m.transferenciaId ? contraparte.get(m.transferenciaId) ?? null : null })) };
  }
  function efeitoDe(m, moeda, rel) {
    const ctx = { moeda };
    if (m.tipo === "APOSTA") return efeitoApostaComResultado(paraMov(m), rel.resultado ? paraMov(rel.resultado) : null, ctx);
    if (m.tipo === "RESULTADO") {
      if (!rel.aposta) throw new Error("RESULTADO sem aposta.");
      return efeitoMovimentacao(paraMov(m), ctx, paraMov(rel.aposta));
    }
    return efeitoMovimentacao(paraMov(m), ctx);
  }
  async function relacionadas(tx, m) {
    if (m.tipo === "APOSTA") return { resultado: await tx.movimentacao.findUnique({ where: { apostaId: m.id } }) };
    if (m.tipo === "RESULTADO") return { aposta: await tx.movimentacao.findUniqueOrThrow({ where: { id: m.apostaId } }) };
    return {};
  }
  async function editar(id, entrada2, usuarioId) {
    const d = validar(editarSchema, entrada2);
    const pre = await db.movimentacao.findUnique({ where: { id }, select: { casaId: true, tipo: true } });
    if (!pre) throw new ErroMovimentacao(404, "Movimentação não encontrada.");
    const permitidos = /* @__PURE__ */ new Set([...CAMPOS_COMUNS, ...CAMPOS_POR_TIPO[pre.tipo]]);
    const invalidos = Object.keys(d).filter((k) => !permitidos.has(k));
    if (invalidos.length) throw new ErroMovimentacao(400, `Campos não se aplicam a ${pre.tipo}: ${invalidos.join(", ")}.`);
    if (pre.tipo === "TRANSF_SAIDA" || pre.tipo === "TRANSF_ENTRADA") return editarTransferencia(id, d, usuarioId);
    return transacao(async (tx) => {
      const casa = await bloquearCasa(tx, pre.casaId);
      const antiga = await tx.movimentacao.findUnique({ where: { id } });
      if (!antiga) throw new ErroMovimentacao(404, "Movimentação não encontrada.");
      const moeda = casa.moeda;
      const rel = await relacionadas(tx, antiga);
      if (moeda === "USD" && d.cotacao === null && antiga.tipo !== "SALDO_INICIAL") {
        throw new ErroMovimentacao(400, "Casa em dólar exige cotação.");
      }
      const dados = {};
      const nova = { ...antiga };
      const dec = (x) => x == null ? null : new Prisma.Decimal(x);
      if (d.valor !== void 0) {
        const v = arred(d.valor);
        dados.valor = v;
        nova.valor = new Prisma.Decimal(v);
      }
      if (d.data !== void 0) dados.data = d.data;
      if (d.descricao !== void 0) dados.descricao = d.descricao ?? null;
      if (d.cotacao !== void 0) {
        nova.cotacao = dec(d.cotacao)?.toDecimalPlaces(6, Prisma.Decimal.ROUND_HALF_UP) ?? null;
        dados.cotacao = nova.cotacao;
      }
      if (d.odd !== void 0) {
        nova.odd = dec(d.odd)?.toDecimalPlaces(3, Prisma.Decimal.ROUND_HALF_UP) ?? null;
        dados.odd = nova.odd;
      }
      if (d.freebet !== void 0) {
        dados.freebet = d.freebet;
        nova.freebet = d.freebet;
      }
      if (d.atualizaBanco !== void 0) {
        dados.atualizaBanco = d.atualizaBanco;
        nova.atualizaBanco = d.atualizaBanco;
      }
      if (d.aplicaNoSaldo !== void 0) {
        dados.aplicaNoSaldo = d.aplicaNoSaldo;
        nova.aplicaNoSaldo = d.aplicaNoSaldo;
      }
      if (antiga.tipo === "RESULTADO" && d.resultado && d.resultado !== antiga.resultado) {
        dados.resultado = d.resultado;
        nova.resultado = d.resultado;
        if (d.valor === void 0) {
          const ap = rel.aposta;
          const padrao2 = retornoPadrao(d.resultado, Number(ap.valor), num2(ap.odd));
          if (padrao2 == null) throw erroRetorno(d.resultado);
          dados.valor = padrao2;
          nova.valor = new Prisma.Decimal(padrao2);
        }
      }
      if (antiga.tipo === "SAQUE") {
        const status = d.statusSaque ?? antiga.statusSaque ?? "SOLICITADO";
        dados.statusSaque = status;
        nova.statusSaque = status;
        if (status === "RECEBIDO") {
          const mantem = d.valor === void 0 && d.cotacao === void 0 && antiga.valorRecebidoBrl != null;
          const brl = d.valorRecebidoBrl != null ? arred(d.valorRecebidoBrl) : mantem ? Number(antiga.valorRecebidoBrl) : paraBrl(Number(nova.valor), moeda, num2(nova.cotacao));
          dados.valorRecebidoBrl = brl;
          nova.valorRecebidoBrl = new Prisma.Decimal(brl);
          if (d.recebidoEm != null) dados.recebidoEm = d.recebidoEm;
          else if (!antiga.recebidoEm) dados.recebidoEm = /* @__PURE__ */ new Date();
        } else {
          dados.valorRecebidoBrl = null;
          dados.recebidoEm = null;
          nova.valorRecebidoBrl = null;
        }
      }
      let resultadoNovo = rel.resultado ?? null;
      if (antiga.tipo === "APOSTA" && rel.resultado) {
        const r = rel.resultado.resultado;
        if (r === "GREEN" || r === "VOID") {
          const antes = retornoPadrao(r, Number(antiga.valor), num2(antiga.odd));
          const depois = retornoPadrao(r, Number(nova.valor), num2(nova.odd));
          if (antes != null && depois != null && antes === Number(rel.resultado.valor) && depois !== antes) {
            resultadoNovo = { ...rel.resultado, valor: new Prisma.Decimal(depois) };
          }
        }
      }
      if (!(nova.tipo === "APOSTA" && Number(nova.valor) === 0 && Number(antiga.valor) === 0)) conferirValor(nova.tipo, Number(nova.valor));
      if (moeda === "USD" && nova.cotacao == null && nova.tipo !== "SALDO_INICIAL") {
        throw new ErroMovimentacao(400, "Casa em dólar exige cotação.");
      }
      const dif = somarEfeitos([desfazer(efeitoDe(antiga, moeda, rel)), efeitoDe(nova, moeda, { ...rel, resultado: resultadoNovo })]);
      const salva = await tx.movimentacao.update({ where: { id }, data: dados });
      if (rel.resultado && resultadoNovo && !resultadoNovo.valor.equals(rel.resultado.valor)) {
        await tx.movimentacao.update({ where: { id: rel.resultado.id }, data: { valor: resultadoNovo.valor } });
      }
      await aplicar(tx, casa, dif, "MOVIMENTACAO_EDITADA", id, `${antiga.tipo} editado`, usuarioId);
      return serializar(salva);
    });
  }
  async function apagar(id, opcoes = {}, usuarioId) {
    const pre = await db.movimentacao.findUnique({ where: { id }, select: { casaId: true, tipo: true } });
    if (!pre) throw new ErroMovimentacao(404, "Movimentação não encontrada.");
    if (pre.tipo === "TRANSF_SAIDA" || pre.tipo === "TRANSF_ENTRADA") return apagarTransferencia(id, usuarioId);
    return transacao(async (tx) => {
      const casa = await bloquearCasa(tx, pre.casaId);
      const m = await tx.movimentacao.findUnique({ where: { id } });
      if (!m) throw new ErroMovimentacao(404, "Movimentação não encontrada.");
      if (m.tipo === "SALDO_INICIAL") {
        const outras = await tx.movimentacao.count({ where: { casaId: m.casaId, NOT: { id } } });
        if (outras > 0) throw new ErroMovimentacao(409, "Não é possível apagar o saldo inicial: a casa tem outras movimentações.");
        if ((opcoes.confirmacaoNome ?? "").trim() !== casa.nome.trim()) {
          throw new ErroMovimentacao(400, "Para apagar o saldo inicial, digite o nome da casa para confirmar.");
        }
      }
      const ef = efeitoDe(m, casa.moeda, await relacionadas(tx, m));
      await tx.movimentacao.delete({ where: { id } });
      await tx.itemLeitura.updateMany({ where: { movimentacaoId: id }, data: { estado: "NOVO", movimentacaoId: null } });
      const daColagem = m.tipo === "APOSTA" && m.idExterno ? m : m.tipo === "RESULTADO" && m.apostaId ? await tx.movimentacao.findFirst({ where: { id: m.apostaId, idExterno: { not: null } } }) : null;
      if (daColagem?.idExterno) {
        const comum = { tipo: "APOSTA", valor: daColagem.valor, moeda: casa.moeda, data: daColagem.data, statusCasa: "CONCLUIDO", estado: "IGNORADO", movimentacaoId: null };
        await tx.itemLeitura.upsert({ where: { casaId_idExterno: { casaId: m.casaId, idExterno: daColagem.idExterno } }, create: { casaId: m.casaId, idExterno: daColagem.idExterno, ...comum }, update: comum });
      }
      await aplicar(tx, casa, desfazer(ef), "MOVIMENTACAO_EXCLUIDA", id, `${m.tipo} excluído`, usuarioId);
      return { ok: true };
    });
  }
  async function registrarResultado(apostaId, entrada2, usuarioId) {
    const ap = await db.movimentacao.findUnique({ where: { id: apostaId }, select: { casaId: true, tipo: true } });
    if (!ap || ap.tipo !== "APOSTA") throw new ErroMovimentacao(404, "Aposta não encontrada.");
    const corpo9 = entrada2 && typeof entrada2 === "object" ? entrada2 : {};
    return criar(ap.casaId, { ...corpo9, tipo: "RESULTADO", apostaId }, usuarioId);
  }
  async function receberSaque(id, entrada2, usuarioId) {
    const d = validar(receberSchema, entrada2 ?? {});
    const m = await db.movimentacao.findUnique({ where: { id }, select: { tipo: true, statusSaque: true } });
    if (!m || m.tipo !== "SAQUE") throw new ErroMovimentacao(404, "Saque não encontrado.");
    if (m.statusSaque === "RECEBIDO") throw new ErroMovimentacao(409, "Este saque já foi recebido.");
    return editar(id, { statusSaque: "RECEBIDO", ...d }, usuarioId);
  }
  async function zerarDivergencia(casaId, usuarioId) {
    const cas = await db.casa.findUnique({ where: { id: casaId }, select: { moeda: true } });
    if (!cas) throw new ErroMovimentacao(404, "Casa não encontrada.");
    const cotacao = await cotacaoPara(cas.moeda, null);
    return transacao(async (tx) => {
      const casa = await bloquearCasa(tx, casaId);
      const movs = await tx.movimentacao.findMany({ where: { casaId } });
      const { divergencia } = metricasCasa(movs.map(paraMov), Number(casa.saldoAtual), { moeda: casa.moeda });
      if (divergencia === 0) throw new ErroMovimentacao(409, "Não há divergência para zerar.");
      const mov = await tx.movimentacao.create({ data: { casaId, tipo: "AJUSTE", valor: divergencia, aplicaNoSaldo: false, cotacao: casa.moeda === "USD" ? cotacao : null, descricao: "Zerar divergência" } });
      await aplicar(tx, casa, efeitoMovimentacao(paraMov(mov), { moeda: casa.moeda }), "MOVIMENTACAO", mov.id, "Divergência zerada", usuarioId);
      return serializar(mov);
    });
  }
  async function bloquearCasas(tx, ids) {
    const unicos = [...new Set(ids)].sort();
    const linhas = await tx.$queryRaw`SELECT id FROM "Casa" WHERE id IN (${Prisma.join(unicos)}) ORDER BY id FOR UPDATE`;
    if (linhas.length !== unicos.length) throw new ErroMovimentacao(404, "Casa não encontrada.");
    const casas = await tx.casa.findMany({ where: { id: { in: unicos } }, select: { id: true, nome: true, moeda: true, saldoAtual: true } });
    return new Map(casas.map((c) => [c.id, c]));
  }
  async function criarTransferenciaTx(tx, entrada2, cotacaoInformada, usuarioId, op = {}) {
    const d = validar(transferenciaSchema, entrada2);
    if (d.origemId === d.destinoId) throw new ErroMovimentacao(400, "Origem e destino precisam ser casas diferentes.");
    const casas = await bloquearCasas(tx, [d.origemId, d.destinoId]);
    const origem = casas.get(d.origemId);
    const destino = casas.get(d.destinoId);
    const usd = origem.moeda === "USD" || destino.moeda === "USD";
    const cotacao = usd ? d.cotacao ?? cotacaoInformada : null;
    if (usd && cotacao == null) throw new ErroMovimentacao(503, "Cotação do dólar indisponível. Informe a cotação manualmente.");
    const valorOrigem = arred(d.valorOrigem);
    let valorDestino;
    if (d.valorDestino != null) valorDestino = arred(d.valorDestino);
    else if (origem.moeda === destino.moeda) valorDestino = valorOrigem;
    else if (origem.moeda === "BRL") valorDestino = arred(valorOrigem / cotacao);
    else valorDestino = arred(valorOrigem * cotacao);
    conferirValor("TRANSF_SAIDA", valorOrigem);
    conferirValor("TRANSF_ENTRADA", valorDestino);
    const aplicaOrigem = op.aplicaNoSaldoOrigem ?? true;
    if (aplicaOrigem && valorOrigem > Number(origem.saldoAtual)) {
      throw new ErroMovimentacao(409, `Saldo insuficiente em ${origem.nome} (${Number(origem.saldoAtual).toFixed(2)}). Atualize o saldo da casa antes.`);
    }
    const transferenciaId = randomUUID();
    const data = d.data ?? /* @__PURE__ */ new Date();
    const comum = { transferenciaId, data, descricao: d.descricao ?? null };
    const idExt = (casaId) => op.idExterno?.casaId === casaId ? op.idExterno.valor : null;
    const saida = await tx.movimentacao.create({ data: { ...comum, casaId: origem.id, tipo: "TRANSF_SAIDA", valor: valorOrigem, cotacao: origem.moeda === "USD" ? cotacao : null, aplicaNoSaldo: aplicaOrigem, idExterno: idExt(origem.id) } });
    const entradaMov = await tx.movimentacao.create({ data: { ...comum, casaId: destino.id, tipo: "TRANSF_ENTRADA", valor: valorDestino, cotacao: destino.moeda === "USD" ? cotacao : null, aplicaNoSaldo: op.aplicaNoSaldoDestino ?? true, idExterno: idExt(destino.id) } });
    await aplicar(tx, origem, efeitoMovimentacao(paraMov(saida), { moeda: origem.moeda }), "MOVIMENTACAO", saida.id, `Transferência → ${destino.nome}`, usuarioId);
    await aplicar(tx, destino, efeitoMovimentacao(paraMov(entradaMov), { moeda: destino.moeda }), "MOVIMENTACAO", entradaMov.id, `Transferência ← ${origem.nome}`, usuarioId);
    return { transferenciaId, saida: serializar(saida), entrada: serializar(entradaMov) };
  }
  async function criarTransferencia(entrada2, usuarioId) {
    const bruto = validar(transferenciaSchema, entrada2);
    const moedas = await db.casa.findMany({ where: { id: { in: [bruto.origemId, bruto.destinoId] } }, select: { moeda: true } });
    const cotacao = moedas.some((c) => c.moeda === "USD") ? await cotacaoPara("USD", bruto.cotacao) : null;
    return transacao((tx) => criarTransferenciaTx(tx, bruto, cotacao, usuarioId));
  }
  async function paresDaTransferencia(id) {
    const m = await db.movimentacao.findUnique({ where: { id }, select: { transferenciaId: true } });
    if (!m) throw new ErroMovimentacao(404, "Transferência não encontrada.");
    if (!m.transferenciaId) {
      const so = await db.movimentacao.findUniqueOrThrow({ where: { id }, select: { casaId: true } });
      return { onde: { id }, casaIds: [so.casaId] };
    }
    const pontas = await db.movimentacao.findMany({ where: { transferenciaId: m.transferenciaId }, select: { casaId: true } });
    return { onde: { transferenciaId: m.transferenciaId }, casaIds: pontas.map((p) => p.casaId) };
  }
  async function editarTransferencia(id, d, usuarioId) {
    const { onde, casaIds } = await paresDaTransferencia(id);
    return transacao(async (tx) => {
      const casas = await bloquearCasas(tx, casaIds);
      const pontas = await tx.movimentacao.findMany({ where: onde });
      const antiga = pontas.find((p) => p.id === id);
      if (!antiga) throw new ErroMovimentacao(404, "Transferência não encontrada.");
      const casa = casas.get(antiga.casaId);
      if (casa.moeda === "USD" && d.cotacao === null) throw new ErroMovimentacao(400, "Casa em dólar exige cotação.");
      const nova = { ...antiga };
      const dados = {};
      if (d.valor !== void 0) {
        const v = arred(d.valor);
        conferirValor(antiga.tipo, v);
        const aumento = arred(v - Number(antiga.valor));
        if (antiga.tipo === "TRANSF_SAIDA" && antiga.aplicaNoSaldo && aumento > 0 && aumento > Number(casa.saldoAtual)) {
          throw new ErroMovimentacao(409, `Saldo insuficiente em ${casa.nome} para aumentar a transferência.`);
        }
        dados.valor = v;
        nova.valor = new Prisma.Decimal(v);
      }
      if (d.cotacao !== void 0) {
        nova.cotacao = d.cotacao == null ? null : new Prisma.Decimal(d.cotacao).toDecimalPlaces(6, Prisma.Decimal.ROUND_HALF_UP);
        dados.cotacao = nova.cotacao;
      }
      const ambas = {};
      if (d.data !== void 0) ambas.data = d.data;
      if (d.descricao !== void 0) ambas.descricao = d.descricao ?? null;
      const ctx = { moeda: casa.moeda };
      const dif = somarEfeitos([desfazer(efeitoMovimentacao(paraMov(antiga), ctx)), efeitoMovimentacao(paraMov(nova), ctx)]);
      const salva = await tx.movimentacao.update({ where: { id }, data: { ...dados, ...ambas } });
      if (Object.keys(ambas).length) {
        await tx.movimentacao.updateMany({ where: { ...onde, NOT: { id } }, data: ambas });
        for (const outra of pontas.filter((p) => p.id !== id)) {
          await aplicar(tx, casas.get(outra.casaId), { saldo: 0, banco: 0, esperado: 0 }, "MOVIMENTACAO_EDITADA", outra.id, `${outra.tipo} editado (data/descrição da transferência)`, usuarioId);
        }
      }
      await aplicar(tx, casa, dif, "MOVIMENTACAO_EDITADA", id, `${antiga.tipo} editado`, usuarioId);
      return serializar(salva);
    });
  }
  async function apagarTransferencia(id, usuarioId) {
    const { onde, casaIds } = await paresDaTransferencia(id);
    return transacao(async (tx) => {
      const casas = await bloquearCasas(tx, casaIds);
      const pontas = await tx.movimentacao.findMany({ where: onde });
      await tx.movimentacao.deleteMany({ where: onde });
      await tx.itemLeitura.updateMany({ where: { movimentacaoId: { in: pontas.map((p) => p.id) } }, data: { estado: "NOVO", movimentacaoId: null } });
      for (const p of pontas) {
        const casa = casas.get(p.casaId);
        const ef = desfazer(efeitoMovimentacao(paraMov(p), { moeda: casa.moeda }));
        await aplicar(tx, casa, ef, "MOVIMENTACAO_EXCLUIDA", p.id, `${p.tipo} excluído (transferência)`, usuarioId);
      }
      return { ok: true };
    });
  }
  const comCasa = { casa: { select: { id: true, nome: true, moeda: true, favorita: true } } };
  async function apostasPendentes() {
    const rows = await db.movimentacao.findMany({ where: { tipo: "APOSTA", resultadoDe: null }, include: comCasa, orderBy: { data: "asc" } });
    return rows.map(({ casa, ...r }) => ({ ...serializar(r), casa }));
  }
  async function saquesPendentes() {
    const rows = await db.movimentacao.findMany({ where: { tipo: "SAQUE", statusSaque: { not: "RECEBIDO" } }, include: comCasa, orderBy: { data: "asc" } });
    return rows.map(({ casa, ...r }) => ({ ...serializar(r), casa }));
  }
  return { criar, listar, editar, apagar, registrarResultado, receberSaque, zerarDivergencia, apostasPendentes, saquesPendentes, criarTransferencia, criarTransferenciaTx, bloquearCasas, aplicar, cotacaoPara };
}
async function podeTrocarMoeda(db, casaId) {
  const n2 = await db.movimentacao.count({ where: { casaId, NOT: { tipo: "SALDO_INICIAL" } } });
  return n2 === 0;
}
init_define_process_env();
function totaisCasa(saldoAtual, m) {
  const abertasFreebet = m.abertasFreebet ?? 0;
  return { disponivel: saldoAtual, emApostas: m.pendentes, abertas: m.abertas - abertasFreebet, abertasFreebet, total: soma([saldoAtual, m.pendentes]) };
}
function totalNasCasas(g) {
  return soma([g.totalEmCasas, g.apostasPendentes.total]);
}
var DIAS_PENDENTE_ANTIGA = 3;
function contarPendentesAntigas(movs, agora) {
  const comResultado = new Set(movs.filter((m) => m.tipo === "RESULTADO" && m.apostaId).map((m) => m.apostaId));
  const limite = agora - DIAS_PENDENTE_ANTIGA * 864e5;
  return movs.filter((m) => m.tipo === "APOSTA" && !comResultado.has(m.id) && !m.fechadaSemResultadoEm && m.data.getTime() < limite).length;
}
init_define_process_env();
var BLOQUEADA = "BLOQUEADA";
var LOG_BLOQUEADA = "BLOQUEADA";
var LOG_RECUPERADA = "RECUPERADA";
var ehBloqueada = (c) => c.status === BLOQUEADA;
var dm = (d) => {
  const b = new Date(d.getTime() - 3 * 36e5);
  return `${String(b.getUTCDate()).padStart(2, "0")}/${String(b.getUTCMonth() + 1).padStart(2, "0")}`;
};
var din = (v, moeda) => `${moeda === "USD" ? "US$" : "R$"} ${v.toFixed(2).replace(".", ",")}`;
function linhasDeBloqueio(casas, logs, desde, ate, cotacao) {
  const noPeriodo = (d) => d.getTime() >= desde.getTime() && d.getTime() < ate.getTime();
  const out = [];
  for (const c of casas) {
    const meus = logs.filter((l) => l.casaId === c.id && (l.tipo === LOG_BLOQUEADA || l.tipo === LOG_RECUPERADA)).sort((a, b) => a.criadoEm.getTime() - b.criadoEm.getTime());
    const emBrl2 = (v) => c.moeda === "BRL" ? arred(v) : cotacao != null ? arred(v * cotacao) : null;
    if (ehBloqueada(c)) {
      const bloq = [...meus].reverse().find((l) => l.tipo === LOG_BLOQUEADA);
      if (!bloq || !noPeriodo(bloq.criadoEm)) continue;
      const v = arred(bloq.valorNovo);
      const brl = emBrl2(v);
      if (brl == null || v === 0) continue;
      out.push({ tipo: "PERDA", casa: c.nome, data: bloq.criadoEm.toISOString(), moeda: c.moeda, valorMoeda: v, valor: -brl, texto: `Perda por bloqueio: ${c.nome} (${dm(bloq.criadoEm)}, ${din(v, c.moeda)})` });
      continue;
    }
    for (let i = 0; i < meus.length; i++) {
      const r = meus[i];
      if (r.tipo !== LOG_RECUPERADA || !noPeriodo(r.criadoEm)) continue;
      const bloq = meus.slice(0, i).reverse().find((l) => l.tipo === LOG_BLOQUEADA);
      if (!bloq || noPeriodo(bloq.criadoEm)) continue;
      const brl = emBrl2(r.valorNovo);
      if (brl == null || r.valorNovo === 0) continue;
      out.push({ tipo: "RECUPERADO", casa: c.nome, data: r.criadoEm.toISOString(), moeda: c.moeda, valorMoeda: arred(r.valorNovo), valor: brl, texto: `Recuperado do bloqueio: ${c.nome} (${dm(r.criadoEm)}, ${din(r.valorNovo, c.moeda)})` });
    }
  }
  return out;
}
var FOLGA_LINHA_BLOQUEIO = 1;
var ehLinhaDeBloqueio = (x) => /bloq|block/i.test(`${x.jogo ?? ""} ${x.texto}`);
function casarBloqueioComPlanilha(planilhas, linhas, cotacao) {
  const norm2 = (s2) => s2.trim().toLowerCase();
  for (const b of linhas) {
    if (b.tipo !== "PERDA") continue;
    for (const p of planilhas) {
      for (let i = p.itens.length - 1; i >= 0; i--) {
        const x = p.itens[i];
        if (x.tipo !== "SO_NA_CASA" || !x.abertaNaCasa || norm2(x.casa) !== norm2(b.casa) || !(Date.parse(x.data ?? "") <= Date.parse(b.data))) continue;
        p.itens.splice(i, 1);
        p.informativos.push({ ...x, tipo: "ABERTA_NO_BLOQUEIO", impacto: 0, texto: `${x.texto}, aberta quando a casa bloqueou: já está na perda por bloqueio` });
      }
    }
  }
  return linhas.map((b) => {
    if (b.tipo !== "PERDA") return b;
    for (const p of planilhas) {
      if (p.moeda !== b.moeda) continue;
      const i = p.itens.findIndex((x) => x.tipo === "SO_NA_PLANILHA" && norm2(x.casa) === norm2(b.casa) && x.impacto > 0 && Math.abs(x.impacto - b.valorMoeda) <= FOLGA_LINHA_BLOQUEIO && ehLinhaDeBloqueio(x));
      if (i < 0) continue;
      const [it] = p.itens.splice(i, 1);
      p.informativos.push({ ...it, tipo: "BLOQUEIO_NA_PLANILHA", texto: `${it.texto}, linha do bloqueio da casa (bate com a perda por bloqueio)` });
      const sobra = arred(it.impacto - b.valorMoeda);
      const valor2 = b.moeda === "BRL" ? sobra : arred(sobra * (cotacao ?? 0));
      return { ...b, valor: valor2, texto: `${b.texto}, já lançada na planilha (${it.jogo ?? it.texto}, ${din(it.impacto, b.moeda)})` };
    }
    return b;
  });
}
function somarBloqueioNoLucroDoApp(p) {
  const linhaPl = arred(p.informativos.filter((i) => i.tipo === "BLOQUEIO_NA_PLANILHA").reduce((s2, i) => s2 + i.impacto, 0));
  if (!linhaPl || p.comecaEm) return;
  const m = p.lucroMes;
  const app = arred(m.app - linhaPl);
  const diferenca = arred(app - m.planilha);
  const explicado = arred([...p.itens, ...p.informativos].filter((i) => i.tipo !== "ANTES_DA_DATA" && i.tipo !== "BLOQUEIO_NA_PLANILHA").reduce((s2, i) => s2 + i.impacto, 0));
  p.lucroMes = { ...m, app, diferenca, explicado, naoExplicado: arred(diferenca - explicado), perdaBloqueio: -linhaPl };
  const bate = Math.abs(arred(diferenca - (m.arredondamento ?? 0) - (m.foraDaConta ?? 0))) < 0.01;
  p.bateu = p.casas.length > 0 && p.itens.length === 0 && bate;
  const u = p.planilha.moeda === "USD" ? "US$" : "R$";
  const f = (x) => `${u} ${x.toFixed(2).replace(".", ",")}`;
  const quando = /^(.*?): planilha /.exec(p.linha)?.[1] ?? "lucro do mês";
  const temLista = p.itens.length + p.informativos.filter((i) => i.tipo !== "ANTES_DA_DATA" && i.tipo !== "BLOQUEIO_NA_PLANILHA").length > 0;
  p.linha = `${quando}: planilha ${f(m.planilha)} × app ${f(app)} (com a perda por bloqueio ${f(-linhaPl)})${Math.abs(diferenca) < 0.01 ? " = bate" : bate ? ` = bate (${m.foraDaConta ? `fora da conta: ${f(m.foraDaConta)} de cash out/outra conta` : `centavos de arredondamento: ${f(diferenca)}`})` : ` (diferença ${f(diferenca)}${temLista ? `; a lista explica ${f(explicado)}` : ""})`}`;
}
async function bloqueiosDoPeriodo(db, casas, desde, ate, cotacao) {
  const logs = await db.historico.findMany({ where: { tipo: { in: [LOG_BLOQUEADA, LOG_RECUPERADA] } }, select: { casaId: true, tipo: true, criadoEm: true, valorNovo: true } });
  if (!logs.length) return [];
  return linhasDeBloqueio(casas.map((c) => ({ id: c.id, nome: c.nome, moeda: c.moeda, status: c.status, saldoAtual: c.saldoAtual, pendentes: c.metricas.pendentes })), logs.map((l) => ({ ...l, valorNovo: Number(l.valorNovo) })), desde, ate, cotacao);
}
function efeitosDoStatus(antes, depois) {
  if (depois === void 0 || depois === antes) return { log: null };
  if (depois === BLOQUEADA) return { log: LOG_BLOQUEADA, incluirNoAtualizar: false };
  if (antes === BLOQUEADA) return { log: LOG_RECUPERADA, incluirNoAtualizar: true };
  return { log: null };
}
async function registrarTrocaDeStatus(tx, casaAtual, data, usuarioId) {
  const ef = efeitosDoStatus(casaAtual.status, data.status);
  const out = {};
  if (ef.incluirNoAtualizar !== void 0) out.incluirNoAtualizar = ef.incluirNoAtualizar;
  else if (ehBloqueada({ status: data.status ?? casaAtual.status }) && data.incluirNoAtualizar) out.incluirNoAtualizar = false;
  if (ef.log) {
    const disponivel = Number(casaAtual.saldoAtual);
    const movs = await tx.movimentacao.findMany({ where: { casaId: casaAtual.id } });
    const pendentes = metricasCasa(movs.map(paraMov), disponivel, { moeda: casaAtual.moeda }).pendentes;
    await tx.historico.create({ data: { casaId: casaAtual.id, valorAnterior: disponivel, valorNovo: arred(disponivel + pendentes), diferenca: 0, tipo: ef.log, observacao: ef.log === LOG_BLOQUEADA ? "Perda por bloqueio: disponível + em apostas congelados" : "Recuperado do bloqueio", usuarioId: usuarioId ?? null } });
  }
  return out;
}
var CotacaoIndisponivel = class extends Error {
  constructor() {
    super("Cotação do dólar indisponível: não é possível converter as casas em USD.");
  }
};
function emBrl(valor2, moeda, cotacao) {
  if (moeda === "BRL") return arred(valor2);
  return cotacao != null ? arred(valor2 * cotacao) : null;
}
function totalBrlDaCasa(saldo, pendentes, moeda, cotacao) {
  const a = emBrl(saldo, moeda, cotacao);
  const b = emBrl(pendentes, moeda, cotacao);
  return a == null || b == null ? null : soma([a, b]);
}
var SEL_MOV_METRICAS = { id: true, tipo: true, valor: true, cotacao: true, odd: true, freebet: true, apostaId: true, resultado: true, statusSaque: true, valorRecebidoBrl: true, atualizaBanco: true, aplicaNoSaldo: true, fechadaSemResultadoEm: true, data: true };
async function casasComMetricas(db, cotacaoUsd) {
  const casas = await db.casa.findMany({ include: { categoria: true, movimentacoes: { select: SEL_MOV_METRICAS } }, orderBy: { nome: "asc" } });
  return casas.map(({ movimentacoes, ...c }) => {
    const saldoAtual = Number(c.saldoAtual);
    const metricas = metricasDaCarteira(c, metricasCasa(movimentacoes.map(paraMov), saldoAtual, { moeda: c.moeda }));
    const ultimaMovimentacaoEm = movimentacoes.reduce((max, m) => m.tipo !== "SALDO_INICIAL" && (!max || m.data > max) ? m.data : max, null);
    const totais = totaisCasa(saldoAtual, metricas);
    const pendentesAntigas = contarPendentesAntigas(movimentacoes, Date.now());
    return { ...c, saldoAtual, saldoBrl: emBrl(saldoAtual, c.moeda, cotacaoUsd), metricas, totais, totalBrl: totalBrlDaCasa(saldoAtual, metricas.pendentes, c.moeda, cotacaoUsd), ultimaMovimentacaoEm, pendentesAntigas };
  });
}
function globais(todas, config, cotacaoUsd) {
  const casas = todas.filter((c) => !ehBloqueada(c));
  if (cotacaoUsd == null && casas.some((c) => c.moeda === "USD")) throw new CotacaoIndisponivel();
  const banco = arred(Number(config?.saldoBanco ?? 0));
  const g = metricasGlobais(casas.map((c) => ({ moeda: c.moeda, saldoAtual: c.saldoAtual, pendentes: c.metricas.pendentes, emTransito: c.metricas.emTransito })), { cotacaoUsd, saldoBanco: soma([banco, -(config?.reservado ?? 0)]), legadoApostas: Number(config?.apostasPendentes ?? 0), legadoSaques: Number(config?.saquesEmTransito ?? 0), incluirSaquesEmTransito: saquesEmTransitoNoPatrimonio() });
  const retidos = config?.retidos ?? [];
  if (cotacaoUsd == null && retidos.some((r) => r.moeda === "USD")) throw new CotacaoIndisponivel();
  const retido = arred(soma(retidos.map((r) => r.moeda === "USD" ? r.valor * cotacaoUsd : r.valor)));
  return { ...g, patrimonioTotal: soma([g.patrimonioTotal, retido]), retido, saldoBanco: banco, reservado: config?.reservado ?? 0 };
}
async function cotacaoSeNecessario(db, obter) {
  const usd = await db.casa.count({ where: { moeda: "USD" } });
  return usd > 0 ? obter() : null;
}
init_define_process_env();
async function painelComCache(db, obterCotacao2, montar) {
  const usd = await db.casa.count({ where: { moeda: "USD" } });
  const cotacao = usd > 0 ? await obterCotacao2() : null;
  return { corpo: await montar(cotacao), doCache: false };
}
init_define_process_env();
init_define_process_env();
init_define_process_env();
var TIPO_RETIDO = "saldo-retido";
async function lerRetidos(db) {
  const r = await db.backup.findFirst({ where: { tipo: TIPO_RETIDO }, orderBy: { criadoEm: "desc" }, select: { arquivoUrl: true } });
  try {
    const o = JSON.parse(r?.arquivoUrl ?? "{}");
    if (!o || typeof o !== "object" || Array.isArray(o)) return {};
    return Object.fromEntries(Object.entries(o).filter(([, v]) => v && Number.isFinite(v.valor) && v.valor > 0));
  } catch {
    return {};
  }
}
async function retidosDasCasas(db) {
  const r = await lerRetidos(db);
  const ids = Object.keys(r);
  if (!ids.length) return [];
  const casas = await db.casa.findMany({ where: { id: { in: ids }, arquivada: false }, select: { id: true, nome: true, moeda: true, status: true }, orderBy: { nome: "asc" } });
  return casas.filter((c) => !ehBloqueada(c)).map((c) => ({ casaId: c.id, nome: c.nome, moeda: c.moeda, valor: r[c.id].valor, em: r[c.id].em }));
}
var ehRestrita = (c, retidos) => !ehBloqueada(c) && (retidos[c.id]?.valor ?? 0) > 0;
var ErroRetido = class extends Error {
};
async function gravarRetido(db, casaId, valor2, agora = /* @__PURE__ */ new Date()) {
  if (!Number.isFinite(valor2) || valor2 < 0 || valor2 > 1e7) throw new ErroRetido("Valor inválido.");
  const casa = await db.casa.findFirst({ where: { id: casaId, arquivada: false }, select: { id: true } });
  if (!casa) throw new ErroRetido("Casa não encontrada (ou arquivada).");
  await db.$transaction(async (tx) => {
    const atual = await lerRetidos(tx);
    if (valor2 > 0) atual[casaId] = { valor: arred(valor2), em: agora.toISOString() };
    else delete atual[casaId];
    await tx.backup.deleteMany({ where: { tipo: TIPO_RETIDO } });
    await tx.backup.create({ data: { tipo: TIPO_RETIDO, arquivoUrl: JSON.stringify(atual), criadoEm: agora } });
  });
  return retidosDasCasas(db);
}
var SOBRA = "[sobra no banco]";
var TERCEIROS = "[terceiros no banco]";
var ATIVAS = { valor: { lt: 0 }, OR: [{ descricao: { startsWith: SOBRA } }, { descricao: { startsWith: TERCEIROS } }] };
async function valorReservado(db) {
  const r = await db.movimentoExterno.aggregate({ _sum: { valor: true }, where: ATIVAS });
  return arred(-Number(r._sum.valor ?? 0));
}
async function configComReservado(db) {
  const [c, reservado, retidos] = await Promise.all([db.configuracao.findUnique({ where: { id: "singleton" } }), valorReservado(db), retidosDasCasas(db)]);
  return c ? { ...c, reservado, retidos } : null;
}
init_define_process_env();
var TIPO_CONTAS = "contas-perfis";
var semAcento = (s2) => s2.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "");
function normPerfil(p) {
  const s2 = String(p ?? "").replace(/\s+/g, " ").trim().slice(0, 40);
  return /^principal$/i.test(semAcento(s2)) || !semAcento(s2).replace(/[^a-z0-9]/gi, "") ? "" : s2;
}
var chavePerfil = (p) => semAcento(normPerfil(p)).toLowerCase().replace(/[^a-z0-9]/g, "");
var mesmoPerfil = (a, b) => chavePerfil(a) === chavePerfil(b);
var nomeBase = (nome2) => nome2.replace(/\s*\(.*\)\s*$/, "").trim();
function apelidoDe(nome2) {
  const m = /\(([^()]*)\)\s*$/.exec(nome2);
  return m && m[1].trim() ? m[1].trim() : null;
}
var chaveBase = (nome2) => semAcento(nomeBase(nome2)).toLowerCase().replace(/[^a-z0-9]/g, "");
function contasIrmas(casa, casas) {
  const b = chaveBase(casa.nome);
  return casas.filter((c) => c.id !== casa.id && chaveBase(c.nome) === b);
}
function limpar(bruto) {
  const out = {};
  if (!bruto || typeof bruto !== "object") return out;
  for (const [id, v] of Object.entries(bruto)) {
    if (!v || typeof v !== "object" || id.length > 40) continue;
    const o = v;
    const perfil = normPerfil(o.perfil);
    const enc = typeof o.encerradaEm === "string" && Number.isFinite(Date.parse(o.encerradaEm)) ? o.encerradaEm : void 0;
    if (perfil || enc) out[id] = { ...perfil ? { perfil } : {}, ...enc ? { encerradaEm: enc } : {} };
  }
  return out;
}
var MAIS_NOVO = [{ criadoEm: "desc" }, { id: "desc" }];
async function lerContas(db) {
  try {
    return await lerContasEstrito(db);
  } catch {
    return {};
  }
}
async function lerContasEstrito(db) {
  const r = await db.backup.findFirst({ where: { tipo: TIPO_CONTAS }, orderBy: MAIS_NOVO, select: { arquivoUrl: true } });
  return r?.arquivoUrl ? limpar(JSON.parse(r.arquivoUrl)) : {};
}
var perfilDe = (mapa, casaId) => mapa[casaId]?.perfil ?? "";
var encerradaEm = (mapa, casaId) => mapa[casaId]?.encerradaEm ?? null;
var ErroConta = class extends Error {
  constructor(msg, status = 400) {
    super(msg);
    this.status = status;
  }
};
async function alterarConta(db, casaId, patch2, dinheiroNaConta) {
  const din3 = patch2.encerrada === true && dinheiroNaConta ? await dinheiroNaConta() : 0;
  return db.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(4120412)`;
    const casa = await tx.casa.findUnique({ where: { id: casaId }, select: { id: true, nome: true } });
    if (!casa) throw new ErroConta("Conta não encontrada.", 404);
    const mapa = await lerContasEstrito(tx);
    const atual = { ...mapa[casaId] ?? {} };
    if (patch2.perfil !== void 0) {
      const p = normPerfil(patch2.perfil);
      if (p) atual.perfil = p;
      else delete atual.perfil;
    }
    if (patch2.encerrada === true && !atual.encerradaEm) {
      if (Math.abs(din3) >= 0.5 && !patch2.forcar) throw new ErroConta(`"${casa.nome}" ainda tem ${din3.toFixed(2)} (disponível + em apostas). Saque e rode o Atualizar nessa conta antes de encerrar, ou confirme para encerrar assim mesmo.`, 409);
      atual.encerradaEm = (/* @__PURE__ */ new Date()).toISOString();
      await tx.casa.update({ where: { id: casaId }, data: { incluirNoAtualizar: false } });
    }
    if (patch2.encerrada === false) delete atual.encerradaEm;
    const novo = { ...mapa };
    if (atual.perfil || atual.encerradaEm) novo[casaId] = atual;
    else delete novo[casaId];
    await tx.backup.create({ data: { tipo: TIPO_CONTAS, arquivoUrl: JSON.stringify(novo), criadoEm: /* @__PURE__ */ new Date() } });
    const velhos = await tx.backup.findMany({ where: { tipo: TIPO_CONTAS }, orderBy: MAIS_NOVO, skip: 20, select: { id: true } });
    if (velhos.length) await tx.backup.deleteMany({ where: { id: { in: velhos.map((v) => v.id) } } });
    return { casaId, nome: casa.nome, perfil: atual.perfil ?? "", encerradaEm: atual.encerradaEm ?? null };
  });
}
async function idsDeOutraConta(db, casaId, ids) {
  const unicos = [...new Set(ids.filter(Boolean))];
  if (!unicos.length) return null;
  const casas = await db.casa.findMany({ select: { id: true, nome: true } });
  const casa = casas.find((c) => c.id === casaId);
  if (!casa) return null;
  const irmas = contasIrmas(casa, casas);
  if (!irmas.length) return null;
  const ids2 = irmas.map((c) => c.id);
  const [movs, itens] = await Promise.all([db.movimentacao.findMany({ where: { casaId: { in: ids2 }, idExterno: { in: unicos } }, select: { casaId: true, idExterno: true } }), db.itemLeitura.findMany({ where: { casaId: { in: ids2 }, idExterno: { in: unicos } }, select: { casaId: true, idExterno: true } })]);
  const por = /* @__PURE__ */ new Map();
  for (const x of [...movs, ...itens]) if (x.idExterno) (por.get(x.casaId) ?? por.set(x.casaId, /* @__PURE__ */ new Set()).get(x.casaId)).add(x.idExterno);
  const top = [...por].sort((a, b) => b[1].size - a[1].size)[0];
  if (!top || top[1].size < 3 || top[1].size * 2 < unicos.length) return null;
  return { conta: irmas.find((c) => c.id === top[0]).nome, n: top[1].size };
}
var textoMistura = (casa, m) => `Leitura recusada para não misturar contas: ${m.n} aposta(s)/transação(ões) desta leitura já são da conta "${m.conta}". O site está logado em outra conta, não na "${casa}". Entre na conta certa (ou use o perfil do Brave dela) e leia de novo.`;
var inicioDoDiaBr = (d) => {
  const b = new Date(d.getTime() - 3 * 36e5);
  return new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate(), 3));
};
function linhasDeContas(casas, mapa, agora = /* @__PURE__ */ new Date()) {
  const hoje = inicioDoDiaBr(agora).getTime();
  return casas.filter((c) => !c.arquivada && c.status !== "BLOQUEADA" && (c.incluirNoAtualizar || mapa[c.id] || c.leitor && c.ultimaLeituraEm)).map((c) => {
    const enc = encerradaEm(mapa, c.id);
    const lidaHoje = !!c.ultimaLeituraEm && c.ultimaLeituraEm.getTime() >= hoje;
    const perfil = perfilDe(mapa, c.id);
    const aviso = !enc && c.incluirNoAtualizar && !lidaHoje ? `não lida hoje${perfil ? ` (abra o perfil "${perfil}" do Brave e clique em Atualizar tudo)` : ""}` : null;
    return { id: c.id, nome: c.nome, casa: nomeBase(c.nome), apelido: apelidoDe(c.nome), moeda: c.moeda, perfil, encerradaEm: enc, noAtualizar: c.incluirNoAtualizar, ultimaLeituraEm: c.ultimaLeituraEm?.toISOString() ?? null, lidaHoje, aviso, total: c.total };
  }).sort((a, b) => a.casa.localeCompare(b.casa, "pt-BR") || Number(!!a.encerradaEm) - Number(!!b.encerradaEm) || a.nome.localeCompare(b.nome, "pt-BR"));
}
var TIPO_ENTRADAS = "planilhar-entradas";
var ENTRADAS_VALIDADE_MS = 24 * 36e5;
async function guardarEntradas(db, perfil, lidaEm, casas) {
  const p = normPerfil(perfil);
  if (!p) throw new ErroConta("O perfil principal não guarda apostas: o Planilhar dele lê as casas na hora.");
  const mapa = await lerContas(db);
  const guardadas = [];
  const recusadas = [];
  for (const c of casas) {
    if (!mesmoPerfil(perfilDe(mapa, c.casaId), p)) {
      recusadas.push({ casaId: c.casaId, motivo: `a conta não é do perfil "${p}"` });
      continue;
    }
    const ids = c.entradas.map((e) => String(e?.id ?? ""));
    const casa = await db.casa.findUnique({ where: { id: c.casaId }, select: { nome: true } });
    const m = casa ? await idsDeOutraConta(db, c.casaId, ids) : null;
    if (!casa || m) {
      recusadas.push({ casaId: c.casaId, motivo: casa && m ? textoMistura(casa.nome, m) : "conta não encontrada" });
      continue;
    }
    const tipo = `${TIPO_ENTRADAS}:${c.casaId}`;
    const dado = { casaId: c.casaId, perfil: p, lidaEm, entradas: c.entradas };
    await db.$transaction([db.backup.deleteMany({ where: { tipo } }), db.backup.create({ data: { tipo, arquivoUrl: JSON.stringify(dado), criadoEm: /* @__PURE__ */ new Date() } })]);
    guardadas.push(c.casaId);
  }
  return { guardadas, recusadas };
}
function soContasNoAtualizar(guardadas, casas) {
  const noAtualizar = new Set(casas.filter((c) => c.incluirNoAtualizar).map((c) => c.id));
  return guardadas.filter((g) => noAtualizar.has(g.casaId));
}
async function entradasDosOutrosPerfis(db, mapa) {
  const ids = Object.keys(mapa).filter((id) => perfilDe(mapa, id) && !encerradaEm(mapa, id));
  if (!ids.length) return [];
  const rs = await db.backup.findMany({ where: { tipo: { in: ids.map((id) => `${TIPO_ENTRADAS}:${id}`) } }, orderBy: MAIS_NOVO, select: { arquivoUrl: true } });
  const out = [];
  for (const r of rs) {
    try {
      const d = JSON.parse(r.arquivoUrl ?? "");
      if (d && typeof d.casaId === "string" && Array.isArray(d.entradas) && mesmoPerfil(d.perfil, perfilDe(mapa, d.casaId)) && !out.some((x) => x.casaId === d.casaId)) out.push(d);
    } catch {
    }
  }
  return out;
}
async function painelExtensao(db, cotacaoUsd) {
  const [casas, config, aConfirmar, contas] = await Promise.all([casasComMetricas(db, cotacaoUsd), configComReservado(db), db.itemLeitura.count({ where: { estado: "NOVO", statusCasa: "CONCLUIDO" } }), lerContas(db)]);
  const g = globais(casas, config, cotacaoUsd);
  return { patrimonioTotal: g.patrimonioTotal, totalCasas: totalNasCasas(g), saldoBanco: g.saldoBanco, aConfirmar, casas: casas.map((c) => {
    const em = c.ultimaLeituraSaldoEm ?? c.ultimaAtualizacao;
    return { id: c.id, nome: c.nome, moeda: c.moeda, saldoAtual: c.saldoAtual, abertas: c.metricas.abertas, emApostas: c.metricas.pendentes, abertasFreebet: c.metricas.abertasFreebet, pendentesAntigas: c.pendentesAntigas, total: totaisCasa(c.saldoAtual, c.metricas).total, ultimaLeituraEm: em ? em.toISOString() : null, nova: !c.ultimaLeituraSaldoEm, incluirNoAtualizar: c.incluirNoAtualizar && !ehBloqueada(c), arquivada: c.arquivada || ehBloqueada(c), status: c.status, leitor: c.leitor, titular: c.titular ?? null, perfil: perfilDe(contas, c.id), encerradaEm: encerradaEm(contas, c.id) };
  }) };
}
init_define_process_env();
init_define_process_env();
var casasDeConversao = (casas) => new Set(casas.filter((c) => !c.arquivada && c.nome.trim() === "P2P").map((c) => c.id));
function eventosDoCambio(movs, moedaDaCasa, opcoes = {}) {
  const eventos = [];
  let semCotacao = 0;
  const usd = (m) => moedaDaCasa.get(m.casaId) === "USD";
  const comCotacao = (m) => m.cotacao != null && m.cotacao > 0 ? arred(m.valor * m.cotacao) : null;
  const conv = opcoes.casasConversao;
  for (const m of opcoes.soConversoes ? movs.filter((x) => conv?.has(x.casaId) && x.tipo !== "SALDO_INICIAL") : movs) {
    if (!usd(m) || !(m.valor > 0)) continue;
    if (m.tipo === "SALDO_INICIAL" || m.tipo === "DEPOSITO" && m.atualizaBanco) {
      const brl = comCotacao(m);
      if (brl == null) semCotacao++;
      else eventos.push({ tipo: "COMPRA", usd: m.valor, brl, data: m.data });
    } else if (m.tipo === "SAQUE" && m.statusSaque === "RECEBIDO" && m.atualizaBanco) {
      const brl = m.valorRecebidoBrl != null && m.valorRecebidoBrl > 0 ? m.valorRecebidoBrl : comCotacao(m);
      if (brl == null) semCotacao++;
      else eventos.push({ tipo: "VENDA", usd: m.valor, brl, data: m.recebidoEm ?? m.data });
    }
  }
  const pares = /* @__PURE__ */ new Map();
  for (const m of movs) if (m.transferenciaId && (m.tipo === "TRANSF_SAIDA" || m.tipo === "TRANSF_ENTRADA")) pares.set(m.transferenciaId, [...pares.get(m.transferenciaId) ?? [], m]);
  for (const par of pares.values()) {
    const saida = par.find((m) => m.tipo === "TRANSF_SAIDA");
    const entrada2 = par.find((m) => m.tipo === "TRANSF_ENTRADA");
    if (!saida || !entrada2 || usd(saida) === usd(entrada2)) continue;
    if (usd(entrada2)) eventos.push({ tipo: "COMPRA", usd: entrada2.valor, brl: saida.valor, data: entrada2.data });
    else eventos.push({ tipo: "VENDA", usd: saida.valor, brl: entrada2.valor, data: saida.data });
  }
  return { eventos, semCotacao };
}
init_define_process_env();
init_define_process_env();
init_define_process_env();
var FUSO = "America/Sao_Paulo";
var fmtDia = new Intl.DateTimeFormat("en-CA", { timeZone: FUSO, year: "numeric", month: "2-digit", day: "2-digit" });
var diaBrasilia = (d) => fmtDia.format(d);
var mesBrasilia = (d) => diaBrasilia(d).slice(0, 7);
function mesAnterior(mes) {
  const [a, m] = mes.split("-").map(Number);
  return m === 1 ? `${a - 1}-12` : `${a}-${String(m - 1).padStart(2, "0")}`;
}
function mesSeguinte(mes) {
  const [a, m] = mes.split("-").map(Number);
  return m === 12 ? `${a + 1}-01` : `${a}-${String(m + 1).padStart(2, "0")}`;
}
function origemDaHora(r) {
  if (!r.fechadaEm) return "APP";
  return r.fechadaEmOrigem === "JOGO" || r.fechadaEmOrigem === "MANUAL" ? r.fechadaEmOrigem : "CASA";
}
var horaIncerta = (r) => {
  const o = origemDaHora(r);
  return o === "JOGO" || o === "APP";
};
function horaDaLeitura(a) {
  if (a.fechadaEm) return { fechadaEm: a.fechadaEm, fechadaEmOrigem: "CASA" };
  if (a.inicioJogo) return { fechadaEm: a.inicioJogo, fechadaEmOrigem: "JOGO" };
  return { fechadaEm: null, fechadaEmOrigem: null };
}
function completarHora(existente, a) {
  const atual = origemDaHora(existente);
  if (atual === "CASA" || atual === "MANUAL") return null;
  const nova = horaDaLeitura(a);
  if (nova.fechadaEmOrigem === "CASA") return nova;
  if (nova.fechadaEmOrigem === "JOGO" && atual === "APP") return nova;
  return null;
}
var TOLERANCIA = 0.01;
var CENTAVOS_BATE = 0.05;
var TAXA_SAQUE = 1;
function momentoSemHora(m, fotos2) {
  if (!SEM_HORA_TIPOS.has(m.tipo)) return m.data;
  const dia = diaBrasilia(m.data);
  if (Date.parse(`${dia}T03:00:00.000Z`) !== m.data.getTime()) return m.data;
  const efeito2 = m.tipo === "SAQUE" || m.tipo === "TRANSF_SAIDA" ? -m.valor : m.valor;
  const alvo = fotos2.filter((f) => f.data > m.data && f.data < m.criadoEm && diaBrasilia(f.data) === dia && f.diferencaOriginal != null).sort((a, b) => a.data.getTime() - b.data.getTime()).find((f) => Math.abs(f.diferencaOriginal - efeito2) <= TOLERANCIA);
  return alvo ? new Date(alvo.data.getTime() - 1) : m.data;
}
var SEM_HORA_TIPOS = /* @__PURE__ */ new Set(["DEPOSITO", "SAQUE", "TRANSF_ENTRADA", "TRANSF_SAIDA"]);
var ehSemHora = (m) => SEM_HORA_TIPOS.has(m.tipo) && m.data.getTime() === Date.parse(`${diaBrasilia(m.data)}T03:00:00.000Z`);
function posicionarSemHora(ms2, fotos2) {
  const candidatas = (m, lista2) => {
    const outros = lista2.filter((x) => x.id !== m.id);
    return fotos2.map((f, k) => ({ f, prev: fotos2[k - 1] })).filter(({ f, prev }) => prev && diaBrasilia(f.data) === diaBrasilia(m.data) && f.data > m.data && f.data < m.criadoEm).map(({ f, prev }) => ({ data: f.data, diferencaOriginal: fecharCasa(prev, outros, { disponivel: f.disponivel, emApostas: f.emApostas }, f.data).diferenca }));
  };
  let out = ms2.map((m) => {
    if (!ehSemHora(m)) return m;
    const antes = momentoSemHora(m, candidatas(m, ms2));
    return antes.getTime() !== m.data.getTime() ? { ...m, data: antes } : m;
  });
  for (let k = 1; k < fotos2.length; k++) {
    const [prev, f] = [fotos2[k - 1], fotos2[k]];
    const grupo = out.filter((m) => ehSemHora(m) && diaBrasilia(f.data) === diaBrasilia(m.data) && f.data > m.data && f.data < m.criadoEm).slice(0, 12);
    if (grupo.length < 2) continue;
    const ids = new Set(grupo.map((m) => m.id));
    const dif = fecharCasa(prev, out.filter((m) => !ids.has(m.id)), { disponivel: f.disponivel, emApostas: f.emApostas }, f.data).diferenca;
    if (dif == null || Math.abs(dif) <= TOLERANCIA) continue;
    const efeito2 = (m) => m.tipo === "SAQUE" || m.tipo === "TRANSF_SAIDA" ? -m.valor : m.valor;
    let achou = null;
    for (let mask = 1; mask < 1 << grupo.length && !achou; mask++) {
      const sub = grupo.filter((_, i) => mask & 1 << i);
      if (sub.length > 1 && Math.abs(soma([...sub.map(efeito2), -dif])) <= TOLERANCIA) achou = new Set(sub.map((m) => m.id));
    }
    if (achou) out = out.map((m) => achou.has(m.id) ? { ...m, data: new Date(f.data.getTime() - 1) } : m);
  }
  return out.map((m) => {
    if (!ehSemHora(m)) return m;
    const ultima2 = candidatas(m, out).at(-1);
    if (ultima2 && ultima2.diferencaOriginal != null && Math.abs(ultima2.diferencaOriginal) <= TOLERANCIA) return { ...m, data: new Date(ultima2.data.getTime() + 1) };
    return m;
  });
}
function fotosComLeitura(fotos2, leituras) {
  let anteriorVale = true;
  return fotos2.filter((f, k) => {
    const prev = fotos2[k - 1];
    const lida = !prev || leituras.some((d) => d > prev.data && d <= f.data);
    anteriorVale = lida || anteriorVale && !f.naoConferida && f.diferenca != null && Math.abs(f.diferenca) <= 0.05;
    return anteriorVale;
  });
}
function posicionarIncertos(ms2, fotos2) {
  let out = ms2;
  for (let k = 1; k < fotos2.length; k++) {
    const [prev, f] = [fotos2[k - 1], fotos2[k]];
    const tardios = out.filter((m) => m.tipo === "RESULTADO" && m.valor > 0 && m.fechadaEm && horaIncerta(m) && m.fechadaEm > prev.data && m.fechadaEm <= f.data && m.criadoEm > f.data);
    if (!tardios.length) continue;
    const mover = (ids) => out.map((m) => ids.includes(m.id) ? { ...m, fechadaEm: new Date(f.data.getTime() + 1) } : m);
    const certa = (lista2) => Math.abs(fecharCasa(prev, lista2, f, f.data).diferenca ?? Infinity) <= 0.05;
    if (certa(out)) continue;
    const grupo = [tardios.map((m) => m.id), ...tardios.map((m) => [m.id])].find((ids) => certa(mover(ids)));
    if (grupo) out = mover(grupo);
  }
  return out;
}
var NOMES = { DEPOSITO: "Depósito", SAQUE: "Saque", TRANSF_ENTRADA: "Transferência recebida", TRANSF_SAIDA: "Transferência enviada", BONUS: "Bônus", SALDO_INICIAL: "Saldo inicial" };
var NOME_RESULTADO = { GREEN: "green", RED: "red", VOID: "anulada", CASHOUT: "cashout" };
var f2 = (x) => x.toFixed(2);
function fecharCasa(anterior, movs, atual, agora) {
  const real = soma([atual.disponivel, atual.emApostas]);
  if (!anterior) return { status: "SEM_FOTO", totalAnterior: null, esperado: null, real, diferenca: null, itens: [], informativos: [] };
  const dentro = (d) => d.getTime() > anterior.data.getTime() && d.getTime() <= agora.getTime();
  const apostas = new Map(movs.filter((m) => m.tipo === "APOSTA").map((m) => [m.id, m]));
  const resolvidas = new Set(movs.filter((m) => m.tipo === "RESULTADO" && m.apostaId).map((m) => m.apostaId));
  const itens = [];
  const informativos = [];
  let abertasNoPeriodo = 0;
  let valorAbertas = 0;
  for (const m of movs) {
    const sinal = m.tipo === "SAQUE" || m.tipo === "TRANSF_SAIDA" ? -1 : 1;
    switch (m.tipo) {
      case "DEPOSITO":
      case "SAQUE":
      case "TRANSF_ENTRADA":
      case "TRANSF_SAIDA":
      case "BONUS":
      case "SALDO_INICIAL":
        if (dentro(m.data)) itens.push({ tipo: m.tipo, quando: m.data, valor: arred(sinal * m.valor), texto: NOMES[m.tipo] ?? m.tipo, ...sinal < 0 && m.taxaSaque ? { comTaxa: true } : {} });
        break;
      case "AJUSTE":
        if (dentro(m.data)) informativos.push(`Ajuste manual de ${f2(m.valor)} (não é dinheiro que entrou ou saiu; não entra na conta)`);
        break;
      case "APOSTA": {
        const stake = m.freebet ? 0 : m.valor;
        const feita = dentro(new Date(Math.min(m.data.getTime(), m.criadoEm.getTime())));
        const registrada = dentro(m.criadoEm);
        const desc = m.descricao ?? "sem descrição";
        if (feita && registrada) {
          if (!resolvidas.has(m.id)) abertasNoPeriodo++, valorAbertas += stake;
        } else if (stake && feita) {
          const depois = m.criadoEm.getTime() > agora.getTime();
          itens.push({ tipo: "APOSTA", quando: m.data, valor: arred(-stake), texto: depois ? `Aposta feita no período e registrada depois desta foto (atualizado depois) (${desc})` : `Aposta feita no período mas registrada antes da foto anterior (${desc})` });
        } else if (stake && registrada) {
          itens.push({ tipo: "APOSTA", quando: m.criadoEm, valor: arred(stake), texto: `Aposta feita antes da foto anterior e só registrada agora (${desc})` });
        }
        break;
      }
      case "RESULTADO": {
        const fechou = m.fechadaEm ?? m.criadoEm;
        const noDisponivel = dentro(fechou);
        const naFoto = dentro(m.criadoEm);
        if (!noDisponivel && !naFoto) break;
        const ap = m.apostaId ? apostas.get(m.apostaId) : void 0;
        if (!ap) throw new Error(`RESULTADO ${m.id} sem a aposta correspondente.`);
        const retorno = ap.freebet ? Math.max(0, m.valor - ap.valor) : m.valor;
        const stake = ap.freebet ? 0 : ap.valor;
        const nome2 = m.resultado ? NOME_RESULTADO[m.resultado] : "resultado";
        const desc = ap.descricao ? ` — ${ap.descricao}` : "";
        const rotulo = `Aposta ${nome2}${ap.freebet ? " (freebet)" : ""}`;
        if (noDisponivel && naFoto) {
          const semHora = horaIncerta(m);
          const fonte = origemDaHora(m) === "JOGO" ? "hora = início do jogo" : "hora = quando a extensão viu";
          itens.push({ tipo: "RESULTADO", quando: fechou, valor: arred(retorno - stake), texto: `${rotulo}: retorno ${f2(m.valor)} − valor ${f2(stake)}${desc}${semHora ? ` (${fonte}; a casa não informa quando fechou: se foi antes da foto anterior, o retorno já estava no saldo e a diferença é esta)` : ""}`, ...semHora ? { incerto: true } : {} });
        } else if (noDisponivel) {
          const depois = m.criadoEm.getTime() > agora.getTime();
          itens.push({ tipo: "RESULTADO", quando: fechou, valor: arred(retorno), texto: depois ? `${rotulo} fechou no período e entrou na extensão depois desta foto (atualizado depois): retorno ${f2(m.valor)}${desc}` : `${rotulo} fechou no período, mas a extensão já tinha o resultado antes da foto anterior: retorno ${f2(m.valor)}${desc}`, ...horaIncerta(m) ? { incerto: true } : {} });
        } else {
          itens.push({ tipo: "RESULTADO", quando: m.criadoEm, valor: arred(-stake), texto: `${rotulo} fechou antes da foto anterior e só entrou agora: sai de "em apostas" ${f2(stake)}${desc}` });
        }
        break;
      }
    }
  }
  if (abertasNoPeriodo) informativos.unshift(`${abertasNoPeriodo} aposta(s) feita(s) no período e ainda aberta(s) (${f2(arred(valorAbertas))}): passam de disponível para "em apostas", não mudam o total`);
  itens.sort((a, b) => a.quando.getTime() - b.quando.getTime());
  const totalAnterior = soma([anterior.disponivel, anterior.emApostas]);
  let esperado = soma([totalAnterior, ...itens.map((i) => i.valor)]);
  let diferenca = soma([real, -esperado]);
  const saques = itens.filter((i) => i.comTaxa);
  if (saques.length && diferenca < -CENTAVOS_BATE && diferenca >= -TAXA_SAQUE * saques.length - 1e-9) {
    itens.push({ tipo: "TAXA", quando: saques.at(-1).quando, valor: diferenca, texto: `Taxa do saque (${saques.length === 1 ? "1 saque" : `${saques.length} saques`})` });
    esperado = real;
    diferenca = 0;
  }
  return { status: Math.abs(diferenca) <= CENTAVOS_BATE ? "BATEU" : "DIFERENCA", totalAnterior, esperado, real, diferenca, itens, informativos };
}
var TIPO_FECHAMENTO = "FECHAMENTO";
var DIAS_FOTOS = 5;
var lidaPelaExtensao = (c) => !!c.leitor && c.leitor !== "p2p" && !c.leitor.startsWith("polymarket") && c.incluirNoAtualizar;
async function leiturasDoSaldo(db, desde, ids) {
  const h = await db.historico.findMany({ where: { casaId: { in: ids }, criadoEm: { gte: desde }, tipo: { not: "MOVIMENTACAO" } }, select: { casaId: true, criadoEm: true } });
  return (casaId) => h.filter((x) => x.casaId === casaId).map((x) => x.criadoEm);
}
function separarCarteiras(movs, casas) {
  const cart = new Set(casas.filter((c) => c.moeda === "USD" && ordemCarteira(c.nome) != null).map((c) => c.id));
  const casaDe = new Map(casas.map((c) => [c.id, c]));
  const pontas = /* @__PURE__ */ new Map();
  for (const m of movs) if (m.transferenciaId) pontas.set(m.transferenciaId, [...pontas.get(m.transferenciaId) ?? [], m]);
  const outraPonta = (m) => m.transferenciaId ? pontas.get(m.transferenciaId)?.find((x) => x.id !== m.id) : void 0;
  const transf = (m) => m.tipo === "TRANSF_SAIDA" || m.tipo === "TRANSF_ENTRADA";
  const pernas = movs.filter((m) => (transf(m) || m.tipo === "SAQUE" || m.tipo === "DEPOSITO") && !cart.has(m.casaId) && casaDe.get(m.casaId)?.moeda === "USD" && (!outraPonta(m) || cart.has(outraPonta(m).casaId))).map((m) => ({ id: m.id, casa: casaDe.get(m.casaId).nome, quando: m.data, valor: (m.tipo === "TRANSF_SAIDA" || m.tipo === "SAQUE" ? 1 : -1) * Number(m.valor), ...transf(m) ? {} : { banco: true } }));
  const fatosDe = (casaId) => movs.filter((m) => m.casaId === casaId && (!transf(m) || !outraPonta(m) || cart.has(outraPonta(m).casaId)));
  return { carteiras: cart, pernas, fatosDe };
}
function comEnvios(r, exp) {
  if (!exp || r.status === "SEM_FOTO" || !exp.pernas.length && Math.abs(exp.taxa) < 5e-3) return r;
  const itens = [...r.itens, ...exp.pernas.map((p) => ({ tipo: p.valor > 0 ? "TRANSF_ENTRADA" : "TRANSF_SAIDA", quando: p.quando, valor: p.valor, texto: p.valor > 0 ? `Recebido (saiu de ${p.casa})` : `Enviado (entrou em ${p.casa})` }))];
  if (Math.abs(exp.taxa) >= 5e-3) itens.push({ tipo: "TAXA", quando: exp.pernas.at(-1)?.quando ?? /* @__PURE__ */ new Date(0), valor: exp.taxa, texto: "Taxa da rede e cotação do dólar no envio" });
  return { ...r, itens, esperado: r.real, diferenca: 0, status: "BATEU" };
}
var casaManual = (c) => !c.leitor && !c.incluirNoAtualizar;
function comMovido(r, quando) {
  if (r.status !== "DIFERENCA" || r.diferenca == null) return r;
  return { ...r, itens: [...r.itens, { tipo: "MOVIDO", quando, valor: r.diferenca, texto: "Saldo que você mudou (o dinheiro mudou de lugar; só o total conta)" }], esperado: r.real, diferenca: 0, status: "BATEU" };
}
var fotosDaCasa = (fs, casaId) => fs.filter((x) => x.casaId === casaId).map((x) => ({ data: x.snapshot.data, disponivel: Number(x.disponivel), emApostas: Number(x.emApostas ?? 0), diferenca: x.diferenca == null ? null : Number(x.diferenca), naoConferida: x.statusFechamento === "NAO_CONFERIDA", statusFechamento: x.statusFechamento }));
var ordem = (s2) => ({ DIFERENCA: 0, NAO_CONFERIDA: 1, SEM_FOTO: 2, BATEU: 3 })[s2];
async function calcularFechamento(db, cotacao, conferidas, agora = /* @__PURE__ */ new Date(), gravando = false, perfil) {
  const [casas, config, movs, anteriores, recentes, contas] = await Promise.all([casasComMetricas(db, cotacao), configComReservado(db), db.movimentacao.findMany({ where: { casa: { arquivada: false } }, select: { id: true, casaId: true, tipo: true, valor: true, data: true, criadoEm: true, fechadaEm: true, fechadaEmOrigem: true, freebet: true, apostaId: true, resultado: true, descricao: true, transferenciaId: true } }), db.snapshotCasa.findMany({ where: { snapshot: { tipo: TIPO_FECHAMENTO }, disponivel: { not: null } }, orderBy: { snapshot: { data: "desc" } }, distinct: ["casaId"], select: { casaId: true, disponivel: true, emApostas: true, diferenca: true, statusFechamento: true, snapshot: { select: { data: true } } } }), db.snapshotCasa.findMany({ where: { snapshot: { tipo: TIPO_FECHAMENTO, data: { gte: new Date(agora.getTime() - DIAS_FOTOS * 864e5), lte: agora } }, disponivel: { not: null } }, orderBy: { snapshot: { data: "asc" } }, select: { casaId: true, disponivel: true, emApostas: true, diferenca: true, statusFechamento: true, snapshot: { select: { data: true } } } }), lerContas(db)]);
  const anteriorDe = new Map(anteriores.map((a) => [a.casaId, a]));
  const movsDe = /* @__PURE__ */ new Map();
  for (const m of movs) {
    const lista2 = movsDe.get(m.casaId) ?? [];
    lista2.push(m);
    movsDe.set(m.casaId, lista2);
  }
  const leituras = await leiturasDoSaldo(db, new Date(agora.getTime() - DIAS_FOTOS * 864e5), casas.filter(lidaPelaExtensao).map((c) => c.id));
  const ok = conferidas ? new Set(conferidas) : null;
  const perfisDaVez = new Set(perfil != null ? [chavePerfil(perfil)] : conferidas?.length ? conferidas.map((id) => chavePerfil(perfilDe(contas, id))) : [""]);
  const doPerfilDaVez = (casaId) => perfisDaVez.has(chavePerfil(perfilDe(contas, casaId))) && !encerradaEm(contas, casaId);
  const retidos = await lerRetidos(db);
  const restritas = new Set(casas.filter((c) => ehRestrita(c, retidos)).map((c) => c.id));
  const sep = separarCarteiras(movs, casas);
  const cart = conferirCarteiras(casas.filter((c) => !c.arquivada && sep.carteiras.has(c.id)).sort((a, b) => ordemCarteira(a.nome) - ordemCarteira(b.nome)).map((c) => {
    const fs = fotosDaCasa(recentes, c.id);
    const ult = fs.length ? fs : anteriorDe.get(c.id) ? fotosDaCasa([anteriorDe.get(c.id)], c.id) : [];
    return entradaCarteira(c.id, [...ult.map((f) => ({ data: f.data, total: soma([f.disponivel, f.emApostas]) })), { data: agora, total: soma([c.totais.disponivel, c.totais.emApostas]) }], sep.fatosDe(c.id));
  }), sep.pernas);
  const resultado = casas.filter((c) => !c.arquivada && !ehBloqueada(c)).map((c) => {
    const ultima2 = anteriorDe.get(c.id);
    const carteira = sep.carteiras.has(c.id);
    const daCasa = carteira ? sep.fatosDe(c.id) : movsDe.get(c.id) ?? [];
    const todasFotos = fotosDaCasa(recentes, c.id);
    const fotos2 = lidaPelaExtensao(c) ? fotosComLeitura(todasFotos, leituras(c.id)) : todasFotos;
    const a = fotos2.at(-1) ?? (ultima2 ? fotosDaCasa([ultima2], c.id)[0] : void 0);
    const anterior = a ? { data: a.data, disponivel: a.disponivel, emApostas: a.emApostas } : null;
    const saldoEm = Math.max(c.ultimaLeituraSaldoEm?.getTime() ?? 0, c.ultimaAtualizacao?.getTime() ?? 0);
    const semLeitura = (lidaPelaExtensao(c) || c.leitor === "p2p" && c.incluirNoAtualizar) && !!c.ultimaLeituraSaldoEm && !!ultima2 && saldoEm < ultima2.snapshot.data.getTime();
    const atual = { disponivel: c.totais.disponivel, emApostas: c.totais.emApostas };
    const r0 = fecharCasa(anterior, posicionarIncertos(posicionarSemHora(daCasa.map((m) => ({ ...m, valor: Number(m.valor), taxaSaque: c.moeda === "USD" && !carteira })), fotos2), fotos2), atual, agora);
    const r = carteira ? comEnvios(r0, cart.porFoto.get(c.id)?.get(agora.getTime())) : casaManual(c) ? comMovido(r0, agora) : r0;
    const daVez = doPerfilDaVez(c.id) && !restritas.has(c.id);
    const naoConferida = daVez && (semLeitura && (r.status === "DIFERENCA" || gravando && r.status === "BATEU") || ok != null && c.incluirNoAtualizar && !ok.has(c.id));
    const status = naoConferida ? "NAO_CONFERIDA" : r.status;
    const diferencaAnterior = a?.statusFechamento === "DIFERENCA" ? a.diferenca : null;
    return { ...r, casaId: c.id, nome: c.nome, moeda: c.moeda, status, statusConta: r.status, ...atual, fotoAnteriorEm: anterior?.data ?? null, diferencaAnterior };
  }).sort((x, y) => ordem(x.status) - ordem(y.status) || x.nome.localeCompare(y.nome, "pt-BR"));
  return { casas: resultado, casasComMetricas: casas, globais: globais(casas, config, cotacao), saldoBanco: Number(config?.saldoBanco ?? 0) };
}
function entradaCarteira(id, fotos2, fatos) {
  const movs = fatos.map((m, i) => ({ ...m, id: String(i), valor: Number(m.valor) }));
  return { id, fotos: fotos2, fatos: (de, ate) => fecharCasa({ data: de, disponivel: 0, emApostas: 0 }, movs.filter((m) => m.tipo !== "APOSTA" && m.tipo !== "RESULTADO"), { disponivel: 0, emApostas: 0 }, ate).esperado ?? 0 };
}
var FotoRepetida = class extends Error {
};
async function gravarFechamento(db, cotacao, conferidas, agora = /* @__PURE__ */ new Date(), perfil) {
  const contas = await lerContas(db);
  const daVez = perfil != null ? [chavePerfil(perfil)] : conferidas?.length ? conferidas.map((id) => chavePerfil(perfilDe(contas, id))) : [""];
  if (!daVez.includes("")) throw new FotoRepetida("A foto do dia é gravada só pelo Atualizar do perfil principal (este é um perfil extra: as leituras das contas dele já foram gravadas).");
  const ultima2 = await db.snapshot.findFirst({ where: { tipo: TIPO_FECHAMENTO }, orderBy: { data: "desc" }, select: { data: true } });
  if (ultima2 && agora.getTime() - ultima2.data.getTime() >= 0 && agora.getTime() - ultima2.data.getTime() < 6e4) throw new FotoRepetida("A foto do dia foi gravada há menos de 1 minuto (nada novo para comparar).");
  const refeitas = await refazerFotos(db, agora, agora);
  const calc = await calcularFechamento(db, cotacao, conferidas, agora, true, perfil);
  const porId = new Map(calc.casas.map((c) => [c.casaId, c]));
  const todas = calc.casasComMetricas.filter((c) => !ehBloqueada(c));
  const snapshot = await db.snapshot.create({ data: { tipo: TIPO_FECHAMENTO, data: agora, cotacao, patrimonioTotal: calc.globais.patrimonioTotal, saldoBanco: calc.saldoBanco, somaSaldosCasas: soma(todas.map((c) => emBrl(c.saldoAtual, c.moeda, cotacao) ?? 0)), quantidadeCasas: todas.length, casas: { create: todas.map((c) => {
    const f = porId.get(c.id);
    return { casaId: c.id, nome: c.nome, saldo: emBrl(c.saldoAtual, c.moeda, cotacao) ?? 0, moeda: c.moeda, saldoOriginal: c.moeda === "USD" ? c.saldoAtual : null, cotacao: c.moeda === "USD" ? cotacao : null, disponivel: c.totais.disponivel, emApostas: c.totais.emApostas, esperado: f?.esperado ?? null, diferenca: f?.diferenca ?? null, statusFechamento: f?.status ?? null, detalhe: f ? { itens: f.itens.map((i) => ({ ...i, quando: i.quando.toISOString() })), informativos: f.informativos, statusConta: f.statusConta } : void 0 };
  }) } }, select: { id: true, data: true } });
  return { ...calc, snapshot, refeitas };
}
var DIAS_REFAZER = 7;
var SEL_REFAZER = { id: true, casaId: true, disponivel: true, emApostas: true, diferenca: true, statusFechamento: true, detalhe: true, snapshot: { select: { data: true } } };
async function refazerFotos(db, ate, agora = /* @__PURE__ */ new Date(), desdeQuando) {
  const padrao2 = new Date(ate.getTime() - DIAS_REFAZER * 864e5);
  const desde = desdeQuando && desdeQuando < padrao2 ? desdeQuando : padrao2;
  const alvo = await db.snapshotCasa.findMany({ where: { snapshot: { tipo: TIPO_FECHAMENTO, data: { gte: desde, lte: ate } }, disponivel: { not: null }, statusFechamento: { not: null } }, select: SEL_REFAZER });
  const comConta = alvo.filter((a) => a.statusFechamento !== "SEM_FOTO");
  if (!comConta.length) return 0;
  const casaIds = [...new Set(comConta.map((a) => a.casaId))];
  const [movs, todas, casas] = await Promise.all([db.movimentacao.findMany({ where: { OR: [{ casaId: { in: casaIds } }, { casa: { arquivada: false } }] }, select: { id: true, casaId: true, tipo: true, valor: true, data: true, criadoEm: true, fechadaEm: true, fechadaEmOrigem: true, freebet: true, apostaId: true, resultado: true, descricao: true, transferenciaId: true } }), db.snapshotCasa.findMany({ where: { casaId: { in: casaIds }, snapshot: { tipo: TIPO_FECHAMENTO, data: { lte: ate } }, disponivel: { not: null } }, orderBy: { snapshot: { data: "asc" } }, select: { casaId: true, disponivel: true, emApostas: true, diferenca: true, statusFechamento: true, snapshot: { select: { data: true } } } }), db.casa.findMany({ select: { id: true, nome: true, moeda: true, arquivada: true, leitor: true, incluirNoAtualizar: true } })]);
  const lidas = new Set(casas.filter((c) => casaIds.includes(c.id)).filter(lidaPelaExtensao).map((c) => c.id));
  const manuais = new Set(casas.filter(casaManual).map((c) => c.id));
  const sep = separarCarteiras(movs, casas);
  const usd = new Set(casas.filter((c) => c.moeda === "USD").map((c) => c.id));
  const inicioCart = new Date(desde.getTime() - 3 * 864e5);
  const cart = conferirCarteiras(casas.filter((c) => sep.carteiras.has(c.id) && casaIds.includes(c.id)).sort((a, b) => ordemCarteira(a.nome) - ordemCarteira(b.nome)).map((c) => entradaCarteira(c.id, fotosDaCasa(todas, c.id).filter((f) => f.data >= inicioCart).map((f) => ({ data: f.data, total: soma([f.disponivel, f.emApostas]) })), sep.fatosDe(c.id))), sep.pernas);
  const leituras = await leiturasDoSaldo(db, new Date(desde.getTime() - 10 * 864e5), [...lidas]);
  const fotosDe = /* @__PURE__ */ new Map();
  const movsDaCasa = /* @__PURE__ */ new Map();
  for (const casaId of casaIds) {
    const ms2 = (sep.carteiras.has(casaId) ? sep.fatosDe(casaId) : movs.filter((m) => m.casaId === casaId)).map((m) => ({ ...m, valor: Number(m.valor), taxaSaque: usd.has(casaId) && !sep.carteiras.has(casaId) }));
    const brutas = fotosDaCasa(todas, casaId);
    const velhas = brutas.filter((f) => f.data < desde);
    const fs = lidas.has(casaId) ? [...velhas, ...fotosComLeitura([...velhas.slice(-1), ...brutas.filter((f) => f.data >= desde)], leituras(casaId)).filter((f) => f.data >= desde)] : brutas;
    fotosDe.set(casaId, fs);
    movsDaCasa.set(casaId, posicionarIncertos(posicionarSemHora(ms2, fs), fs));
  }
  let mudou = 0;
  for (const a of comConta) {
    const t = a.snapshot.data.getTime();
    const ant = fotosDe.get(a.casaId)?.filter((x) => x.data.getTime() < t).at(-1);
    if (!ant) continue;
    if (!fotosDe.get(a.casaId)?.some((x) => x.data.getTime() === t)) {
      if (a.statusFechamento !== "DIFERENCA") continue;
      const d = a.detalhe ?? {};
      await db.snapshotCasa.update({ where: { id: a.id }, data: { statusFechamento: "NAO_CONFERIDA", detalhe: { ...d, statusConta: d.statusConta ?? "DIFERENCA", atualizadoDepois: agora.toISOString(), antes: d.antes ?? { status: a.statusFechamento, diferenca: a.diferenca == null ? null : Number(a.diferenca) } } } });
      mudou++;
      continue;
    }
    const r0 = fecharCasa(ant, movsDaCasa.get(a.casaId) ?? [], { disponivel: Number(a.disponivel), emApostas: Number(a.emApostas ?? 0) }, a.snapshot.data);
    const r = sep.carteiras.has(a.casaId) ? comEnvios(r0, cart.porFoto.get(a.casaId)?.get(t)) : manuais.has(a.casaId) ? comMovido(r0, a.snapshot.data) : r0;
    const det = a.detalhe ?? {};
    const status = a.statusFechamento === "NAO_CONFERIDA" ? "NAO_CONFERIDA" : r.status;
    const contaAntes = det.statusConta ?? a.statusFechamento;
    const difAntes = a.diferenca == null ? null : Number(a.diferenca);
    if (r.status === contaAntes && r.diferenca != null && difAntes != null && Math.abs(r.diferenca - difAntes) < 5e-3) continue;
    await db.snapshotCasa.update({ where: { id: a.id }, data: { esperado: r.esperado, diferenca: r.diferenca, statusFechamento: status, detalhe: { itens: r.itens.map((i) => ({ ...i, quando: i.quando.toISOString() })), informativos: r.informativos, statusConta: r.status, atualizadoDepois: agora.toISOString(), antes: det.antes ?? { status: a.statusFechamento, diferenca: difAntes } } } });
    mudou++;
  }
  return mudou;
}
function resumoFechamento(casas) {
  const conta = (s2) => casas.filter((c) => c.status === s2).length;
  return { bateu: conta("BATEU"), diferenca: conta("DIFERENCA"), naoConferida: conta("NAO_CONFERIDA"), semFoto: conta("SEM_FOTO") };
}
init_define_process_env();
init_define_process_env();
init_define_process_env();
init_define_process_env();
var FalhaLeitura = class extends Error {
  constructor(tipo, detalhe) {
    super(detalhe);
    this.tipo = tipo;
  }
};
var OP_PS_PLANILHAS = "prostake:planilhas";
var OP_PS_APOSTAS = "prostake:apostas";
var OP_PS_RECORTE = "prostake:recorte";
var ehBonusProstake = (evento) => /^\s*(bonifica[cç][aã]o|b[oô]nus)(?![\p{L}\p{N}])/iu.test(evento) && !/\s(x|vs\.?|v)\s/i.test(evento);
var ehPlanilhaVip = (_nome) => false;
var fora = (o) => new FalhaLeitura("nao_reconhecido", `Resposta do ProStake fora do padrão (${o}).`);
var obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
var numero = (v) => typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v)) ? Number(v) : null;
var RESULTADOS = { pending: "PENDENTE", green: "GREEN", red: "RED", void: "VOID", half_green: "MEIO_GREEN", half_red: "MEIO_RED", cashout: "CASHOUT" };
var nomePlanilha = (s2) => s2.trim().toLowerCase();
function ultima(respostas, op) {
  const r = [...respostas].reverse().find((x) => x.operacao === op && !x.falhou && Array.isArray(x.corpo));
  return r ? r.corpo : null;
}
function lerRedeProstake(respostas, escolhidasNomes, planilharNomes = escolhidasNomes) {
  if (respostas.some((r) => r.falhou && (r.operacao === OP_PS_APOSTAS || r.operacao === OP_PS_PLANILHAS))) throw fora("a escuta viu a resposta mas não conseguiu copiar");
  const cfg = ultima(respostas, OP_PS_PLANILHAS);
  const bets = ultima(respostas, OP_PS_APOSTAS);
  if (!cfg) throw new FalhaLeitura("nao_reconhecido", "O ProStake não mandou a lista de planilhas (entre no ProStake no Brave e tente de novo).");
  if (!bets) throw new FalhaLeitura("nao_reconhecido", "O ProStake não mandou as apostas (a página carregou?).");
  const rec = obj([...respostas].reverse().find((x) => x.operacao === OP_PS_RECORTE && !x.falhou)?.corpo);
  const anteriores = /* @__PURE__ */ new Map();
  let lidasNoRecorte = null;
  if (rec) {
    if (!Array.isArray(rec.anteriores) || rec.escolhidas != null && !Array.isArray(rec.escolhidas)) throw fora("recorte");
    for (const a of rec.anteriores.map(obj)) {
      const lucro = numero(a?.lucro);
      const quantidade = numero(a?.quantidade);
      if (!a || lucro == null || quantidade == null) throw fora("recorte: total das antigas");
      const id = String(a.bankroll_id ?? "");
      const ant = anteriores.get(id) ?? { quantidade: 0, lucro: 0 };
      anteriores.set(id, { quantidade: ant.quantidade + quantidade, lucro: ant.lucro + lucro });
    }
    if (Array.isArray(rec.escolhidas)) lidasNoRecorte = new Set(rec.escolhidas.map((n2) => nomePlanilha(String(n2))));
  }
  const planilhas = [];
  for (const c of cfg.map(obj)) {
    if (!c) throw fora("planilha");
    if (c.is_deleted === true) continue;
    const id = String(c.id ?? "");
    const nome2 = typeof c.name === "string" ? c.name : "";
    if (!id || !nome2) throw fora("planilha sem id/nome");
    const moeda = c.currency === "BRL" ? "BRL" : c.currency === "USDC" || c.currency === "USD" || c.currency === "USDT" ? "USD" : null;
    if (!moeda) throw fora(`moeda da planilha "${String(c.currency)}"`);
    const ant = anteriores.get(id);
    planilhas.push({ id, nome: nome2, moeda, unidade: c.unit_type === "fixed" ? numero(c.unit_value) : null, ...c.unit_type === "percentage" ? { percentual: numero(c.unit_value) } : {}, inicial: numero(c.initial_bankroll), tipoUnidade: typeof c.unit_type === "string" ? c.unit_type : null, ...ant ? { lucroAnterior: ant.lucro, apostasAnteriores: ant.quantidade } : {} });
  }
  const avisos = [];
  const achadas = /* @__PURE__ */ new Map();
  const naoAchadas = [];
  const nomesTodos = [...new Map([...escolhidasNomes, ...planilharNomes].map((n2) => [nomePlanilha(n2), n2])).values()];
  for (const nome2 of nomesTodos) {
    const iguais = planilhas.filter((p) => nomePlanilha(p.nome) === nomePlanilha(nome2));
    if (iguais.length === 1 && lidasNoRecorte && !lidasNoRecorte.has(nomePlanilha(nome2))) {
      naoAchadas.push(nome2);
      avisos.push(`Planilha "${nome2}" foi escolhida depois desta leitura do ProStake: atualize de novo para lê-la.`);
    } else if (iguais.length === 1) achadas.set(nomePlanilha(nome2), iguais[0]);
    else {
      naoAchadas.push(nome2);
      avisos.push(iguais.length ? `Planilha "${nome2}" aparece ${iguais.length} vezes no ProStake: nenhuma foi lida.` : `Planilha "${nome2}" não existe no ProStake: não foi lida (nenhuma outra no lugar).`);
    }
  }
  const da = (nomes2) => nomes2.map((n2) => achadas.get(nomePlanilha(n2))).filter((p) => !!p);
  const escolhidas = [...new Set(da(escolhidasNomes))];
  const destinos = [...new Set(da(planilharNomes))].filter((p) => !ehPlanilhaVip(p.nome));
  const todas = [...new Set(da(nomesTodos))];
  const ids = new Set(todas.map((p) => p.id));
  const apostas = [];
  for (const b of bets.map(obj)) {
    if (!b) throw fora("aposta");
    const planilhaId = String(b.bankroll_id ?? "");
    if (!ids.has(planilhaId)) continue;
    const resultado = RESULTADOS[String(b.result ?? "")];
    if (!resultado) throw fora(`resultado "${String(b.result)}"`);
    const valor2 = numero(b.bet_amount);
    const lucro = numero(b.profit_loss) ?? 0;
    const data = typeof b.bet_date === "string" && Number.isFinite(Date.parse(b.bet_date)) ? new Date(b.bet_date).toISOString() : null;
    if (valor2 == null || !data) throw fora("aposta sem valor ou data");
    const evento = String(b.event_name ?? "");
    apostas.push({ id: String(b.id), planilhaId, casa: String(b.bookmaker ?? ""), evento, mercado: String(b.market ?? ""), odd: numero(b.odds), valor: valor2, resultado, lucro, data, criadaEm: typeof b.created_at === "string" ? b.created_at : data, ajuste: /^\s*ajuste\s+(de\s+)?saldo\s*$/i.test(evento), bonus: ehBonusProstake(evento), unidades: numero(b.units_bet), comissao: numero(b.commission) });
  }
  return { planilhas, escolhidas, destinos, todas, naoAchadas, apostas, avisos };
}
var FUSO2 = "America/Sao_Paulo";
var mesBrasiliaIso = (iso3) => new Intl.DateTimeFormat("en-CA", { timeZone: FUSO2, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso3)).slice(0, 7);
function mesProstake(apostas, planilhaId, mes) {
  const doMes = apostas.filter((a) => a.planilhaId === planilhaId && mesBrasiliaIso(a.data) === mes);
  const r23 = (x) => Math.round(x * 100) / 100;
  return { lucro: r23(doMes.filter((a) => a.resultado !== "PENDENTE").reduce((s2, a) => s2 + a.lucro, 0)), volume: r23(doMes.reduce((s2, a) => s2 + a.valor, 0)), total: doMes.length, pendentes: doMes.filter((a) => a.resultado === "PENDENTE").length, ajustes: r23(doMes.filter((a) => a.ajuste).reduce((s2, a) => s2 + a.lucro, 0)) };
}
init_define_process_env();
var nomeCasa = (s2) => s2.replace(/\s*\(.*\)\s*$/, "").toLowerCase().replace(/[^a-z0-9]/g, "");
var H = 36e5;
var r2 = (x) => Math.round(x * 100) / 100;
var lucroApp = (a) => a.resultado == null || a.retorno == null ? null : r2(a.freebet ? Math.max(0, a.retorno - a.valor) : a.retorno - a.valor);
var NOME_RES = { GREEN: "green", RED: "red", VOID: "anulada", CASHOUT: "cashout", PENDENTE: "pendente", MEIO_GREEN: "meio green", MEIO_RED: "meio red" };
function planilhaDaCasa(c, escolhidas, porMoeda = escolhidas) {
  if (c.planilha) return escolhidas.find((p) => nomePlanilha(p.nome) === nomePlanilha(c.planilha)) ?? null;
  const mesmas = porMoeda.filter((p) => p.moeda === c.moeda && p.id !== "manual");
  return mesmas.length === 1 ? mesmas[0] : null;
}
var RES_PS = { PENDENTE: "pending", GREEN: "green", RED: "red", VOID: "void", MEIO_GREEN: "half_green", MEIO_RED: "half_red", CASHOUT: "cashout" };
var PARADAS = /* @__PURE__ */ new Set(["x", "vs", "v", "fc", "cf", "sc", "ac", "ec", "de", "da", "do", "das", "dos", "e", "the", "of", "club", "clube"]);
var tokensNome = (s2) => s2.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9.]+/g, " ").split(" ").map((t) => t.replace(/^\.+|\.+$/g, "")).filter((t) => t && !PARADAS.has(t));
var tokIgual = (a, b) => a === b || Math.min(a.length, b.length) >= 4 && !/\d/.test(a + b) && (a.startsWith(b) || b.startsWith(a));
function semelhanca(a, b) {
  if (!a || !b) return null;
  const ta = [...new Set(tokensNome(a))], tb = [...new Set(tokensNome(b))];
  if (!ta.length || !tb.length) return null;
  const [menor, maior] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
  return menor.filter((t) => maior.some((u) => tokIgual(t, u))).length / menor.length;
}
function partesDescricao(d) {
  const [ev, ...resto] = d.split(" — ");
  if (!ev || !/\s(x|vs\.?|v|@)\s/i.test(` ${ev} `) || /bet id|bet slip/i.test(d)) return { evento: null, mercado: null };
  return { evento: ev, mercado: resto.join(" — ") || null };
}
var NOME_MIN = 0.5;
var CENTAVOS = 0.05;
var SEP_TIMES = /\s(?:x|vs\.?|v|@)\s/i;
function timesDoEvento(ev) {
  if (!ev) return null;
  const p = ev.split(SEP_TIMES).map((s2) => s2.trim());
  return p.length === 2 && p[0] && p[1] ? [p[0], p[1]] : null;
}
var GENERICOS = /* @__PURE__ */ new Set(["al", "el", "city", "united", "utd", "state", "st", "real", "sporting", "athletic", "atletico", "university", "univ", "women", "w", "u21", "u23", "u19", "sc", "fk", "sk", "if", "bk", "cd", "ca", "cs", "afc"]);
var tokensTime = (s2) => {
  const t = [...new Set(tokensNome(s2))];
  const f = t.filter((x) => !GENERICOS.has(x));
  return f.length ? f : t;
};
function semelhancaTime(a, b) {
  const ta = tokensTime(a), tb = tokensTime(b);
  if (!ta.length || !tb.length) return 0;
  const [menor, maior] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
  return menor.filter((t) => maior.some((u) => tokIgual(t, u))).length / menor.length;
}
function jogoInfo(a, b) {
  const ta = timesDoEvento(a), tb = timesDoEvento(b);
  if (!ta || !tb) return { nome: semelhanca(a, b), umTime: false };
  const s2 = semelhancaTime;
  const ords = [[s2(ta[0], tb[0]), s2(ta[1], tb[1])], [s2(ta[0], tb[1]), s2(ta[1], tb[0])]];
  const ambos = ords.filter(([x, y]) => x > 0 && y > 0).map(([x, y]) => 0.5 + (x + y) / 4);
  if (ambos.length) return { nome: Math.max(...ambos), umTime: false };
  return ords.some(([x, y]) => Math.max(x, y) >= 0.99) ? { nome: NOME_MIN, umTime: true } : { nome: 0, umTime: false };
}
var semelhancaJogo = (a, b) => jogoInfo(a, b).nome;
function mesmaPartida(a, b, horaIgual = false) {
  const ta = timesDoEvento(a), tb = timesDoEvento(b);
  if (!ta || !tb) return (semelhanca(a, b) ?? 0) >= 0.8;
  const s2 = semelhancaTime;
  if (Math.min(s2(ta[0], tb[0]), s2(ta[1], tb[1])) >= NOME_MIN || Math.min(s2(ta[0], tb[1]), s2(ta[1], tb[0])) >= NOME_MIN) return true;
  return horaIgual && jogoInfo(a, b).umTime;
}
function selecaoDoMercado(mercado, times) {
  if (!mercado) return null;
  const tm = tokensNome(mercado);
  if (times) {
    const cita = times.map((t) => {
      const tt = tokensTime(t);
      return tt.filter((x) => tm.some((u) => tokIgual(x, u))).length / tt.length;
    });
    if (cita[0] >= NOME_MIN !== cita[1] >= NOME_MIN) return cita[0] >= NOME_MIN ? times[0] : times[1];
    if (cita[0] >= NOME_MIN) return null;
  }
  return tm.some((t) => t === "draw" || t === "empate") && !/draw no bet|empate anula/i.test(mercado) ? "empate" : null;
}
var direcao = (m) => {
  const t = tokensNome(m);
  const o = t.some((x) => x === "over" || x === "mais" || x === "acima"), u = t.some((x) => x === "under" || x === "menos" || x === "abaixo");
  return o === u ? null : o ? "mais de" : "menos de";
};
var linhasDe = (m) => new Set([...m.matchAll(/\d+[.,]\d+/g)].map((x) => String(Math.abs(Number(x[0].replace(",", "."))))));
function selecaoDiferente(mA, evA, mP, evP) {
  if (!mA || !mP) return null;
  const sa = selecaoDoMercado(mA, timesDoEvento(evA)), sp = selecaoDoMercado(mP, timesDoEvento(evP));
  if (sa && sp && (sa === "empate" || sp === "empate" ? sa !== sp : semelhancaTime(sa, sp) < NOME_MIN)) return `seleção diferente (${sa} × ${sp})`;
  const da = direcao(mA), dp = direcao(mP);
  if (da && dp && da !== dp) return `seleção diferente (${da} × ${dp})`;
  const la = linhasDe(mA), lp = linhasDe(mP);
  if (la.size && lp.size && ![...la].some((x) => lp.has(x))) return `linha diferente (${[...la].join("/")} × ${[...lp].join("/")})`;
  return null;
}
var oddApp = (a) => oddReal(a.odd) ?? (a.resultado === "GREEN" && !a.freebet && a.retorno != null && a.valor > 0 ? a.retorno / a.valor : null);
var oddPs = (p) => p.odd ?? (p.resultado === "GREEN" && p.valor > 0 ? (p.lucro + p.valor) / p.valor : null);
var oddsIguais = (a, b) => Math.abs(a - b) <= 6e-3;
var oddReal = (o) => o != null && o > 1.001 ? o : null;
var cashoutDevolvido = (a) => a.resultado === "CASHOUT" && a.retorno != null && Math.abs(a.retorno - a.valor) <= 0.011;
var soDia = (iso3) => {
  const t = Date.parse(iso3);
  return Number.isFinite(t) && (t - 3 * H) % (24 * H) === 0;
};
var distJogo = (px, t) => {
  const ini = Date.parse(px.data);
  if (!soDia(px.data)) return ini - t;
  return t < ini ? ini - t : t > ini + 24 * H ? ini + 24 * H - t : 0;
};
var cmpChave = (x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2] || x[3] - y[3] || (x[4] ?? 0) - (y[4] ?? 0);
var mercadoInteiro = (a, b) => {
  const ta = new Set(tokensNome(a ?? "")), tb = new Set(tokensNome(b ?? ""));
  const uniao = (/* @__PURE__ */ new Set([...ta, ...tb])).size;
  return uniao ? [...ta].filter((t) => tb.has(t)).length / uniao : 0;
};
var normalizarSel = (x) => (x ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
var DESDE_2B = Date.parse("2026-12-01T03:00:00.000Z");
function stakeSoNaPlanilhaMaisAntiga(relatorio, nomes2) {
  const stake = new Set(nomes2.map(nomeCasa));
  let melhor = null;
  for (const p of relatorio?.planilhas ?? []) for (const i of p?.itens ?? []) {
    if (typeof i?.data !== "string" || !Number.isFinite(Date.parse(i.data)) || !stake.has(nomeCasa(String(i.casa ?? "")))) continue;
    if (i.tipo !== "SO_NA_PLANILHA" && !(i.tipo === "SO_NA_CASA" && !i.abertaNaCasa && Date.parse(i.data) >= DESDE_2B)) continue;
    if (melhor == null || Date.parse(i.data) < Date.parse(melhor)) melhor = new Date(Date.parse(i.data)).toISOString();
  }
  return melhor;
}
function casarApostas(app, ps, casaDe, dataEhJogo) {
  const arestas = [];
  for (const ap of app) {
    const pa = partesDescricao(ap.descricao);
    const oa = oddApp(ap);
    for (const px of ps) {
      if (ap.semJogo) {
        const ids2 = casaDe(px);
        if (!(Array.isArray(ids2) ? ids2.includes(ap.casaId) : ids2 === ap.casaId) || Math.abs(px.valor - ap.valor) > 0.011) continue;
        const op2 = oddPs(px);
        if (oa == null || op2 == null || !oddsIguais(oa, op2) || Math.abs(distJogo(px, ap.data.getTime())) > 48 * H) continue;
        const n2 = (x) => normalizarSel(x);
        const pedacos = ap.descricao.split(" — ");
        const sels = [ap.descricao, ...pedacos, ...pedacos.map((p) => p.includes(": ") ? p.slice(p.lastIndexOf(": ") + 2) : "")].map(n2).filter(Boolean);
        const m2 = sels.some((s2) => n2(px.evento) === s2 || n2(px.mercado) === s2) || !!pa.evento && n2(px.evento) === n2(pa.evento) ? 1 : 0;
        arestas.push({ ap, px, chave: [0, m2, 1, 0] });
        continue;
      }
      if (ap.selecaoCasa && !timesDoEvento(px.evento)) {
        const ids2 = casaDe(px);
        if (!(Array.isArray(ids2) ? ids2.includes(ap.casaId) : ids2 === ap.casaId) || Math.abs(px.valor - ap.valor) > 0.011) continue;
        const op2 = oddPs(px);
        if (oa == null || op2 == null || !oddsIguais(oa, op2) || Math.abs(distJogo(px, ap.data.getTime())) > 72 * H) continue;
        const sel = normalizarSel(ap.selecaoCasa);
        if (!sel || normalizarSel(px.evento) !== sel && normalizarSel(px.mercado) !== sel) continue;
        arestas.push({ ap, px, chave: [0, 1, 1, 0] });
        continue;
      }
      const ids = casaDe(px);
      if (!(Array.isArray(ids) ? ids.includes(ap.casaId) : ids === ap.casaId) || Math.abs(px.valor - ap.valor) > CENTAVOS + 1e-3) continue;
      if (cashoutDevolvido(ap) && !(px.resultado !== "PENDENTE" && Math.abs(px.lucro) < 5e-3)) continue;
      const { nome: nome2, umTime } = jogoInfo(pa.evento, px.evento);
      if (nome2 != null && nome2 < NOME_MIN) continue;
      if (umTime && !(dataEhJogo(ap.casaId) && !soDia(px.data) && Math.abs(distJogo(px, ap.data.getTime())) <= H)) continue;
      if (selecaoDiferente(pa.mercado, pa.evento, px.mercado, px.evento)) continue;
      const dt = distJogo(px, ap.data.getTime());
      const dc = Date.parse(px.criadaEm) - ap.data.getTime();
      const ok = ap.multipla ? !timesDoEvento(px.evento) && Math.abs(dt) <= 48 * H && oddApp(ap) != null && oddPs(px) != null && oddsIguais(oddApp(ap), oddPs(px)) : dataEhJogo(ap.casaId) ? Math.abs(dt) <= (nome2 != null ? 36 : 6) * H : dt >= -12 * H && dt <= 10 * 24 * H && dc <= 48 * H;
      if (!ok) continue;
      const op = oddPs(px);
      if (Math.abs(px.valor - ap.valor) > 0.011 && !(nome2 != null && oa != null && op != null && oddsIguais(oa, op))) continue;
      const mercado = semelhanca(pa.mercado, px.mercado);
      const m = mercado == null ? 0 : mercado >= NOME_MIN ? mercado : -1;
      arestas.push({ ap, px, chave: [nome2 ?? 0, m, oa != null && op != null ? oddsIguais(oa, op) ? 1 : -1 : 0, nome2 != null ? -Math.round(Math.abs(dt) / H) : 0, nome2 != null ? mercadoInteiro(pa.mercado, px.mercado) : 0] });
    }
  }
  const par = /* @__PURE__ */ new Map();
  const usadas = /* @__PURE__ */ new Set();
  for (let mudou = true; mudou; ) {
    mudou = false;
    const vivas = arestas.filter((e) => !par.has(e.ap.id) && !usadas.has(e.px.id));
    const doAp = /* @__PURE__ */ new Map(), doPx = /* @__PURE__ */ new Map();
    for (const e of vivas) {
      (doAp.get(e.ap.id) ?? doAp.set(e.ap.id, []).get(e.ap.id)).push(e);
      (doPx.get(e.px.id) ?? doPx.set(e.px.id, []).get(e.px.id)).push(e);
    }
    const unicoMelhor = (l, conteudo) => {
      const ord = [...l].sort((x, y) => cmpChave(y.chave, x.chave) || conteudo(x).localeCompare(conteudo(y)));
      const empatadas = ord.filter((e) => cmpChave(e.chave, ord[0].chave) === 0);
      return empatadas.length === 1 || empatadas.every((e) => conteudo(e) === conteudo(ord[0])) ? ord[0] : null;
    };
    const doPxConteudo = (e) => JSON.stringify([e.px.evento, e.px.mercado, e.px.valor, e.px.odd, e.px.resultado, e.px.lucro, e.px.data]);
    const doApConteudo = (e) => JSON.stringify([e.ap.semJogo ? e.ap.descricao : partesDescricao(e.ap.descricao), e.ap.valor, oddApp(e.ap), e.ap.resultado, e.ap.retorno, e.ap.freebet, e.ap.data.getTime()]);
    for (const [, l] of doAp) {
      const e = unicoMelhor(l, doPxConteudo);
      if (!e || par.has(e.ap.id) || usadas.has(e.px.id)) continue;
      const doOutro = unicoMelhor((doPx.get(e.px.id) ?? []).filter((x) => !par.has(x.ap.id)), doApConteudo);
      if (doOutro?.ap.id !== e.ap.id) continue;
      par.set(e.ap.id, e.px);
      usadas.add(e.px.id);
      mudou = true;
      break;
    }
  }
  const sobras = arestas.filter((e) => !par.has(e.ap.id) && !usadas.has(e.px.id));
  return { par, usadas, sobras };
}
var TIPO_CURTO = { SO_NA_CASA: "só na casa", SO_NA_PLANILHA: "só na planilha", DIFERENTE: "diferente", SEM_RESULTADO_NA_CASA: "sem resultado na extensão", FALTA_MARCAR: "falta marcar", NAO_CASOU: "não casou", CASA_SEM_LEITURA: "casa sem leitura", ANTES_DA_LEITURA: "antes da leitura", ANTES_DA_DATA: "antes da data", CASHOUT_DEVOLVIDO: "cashout devolvido", ARREDONDAMENTO: "centavos", OUTRA_CONTA: "de outra conta", BLOQUEIO_NA_PLANILHA: "linha do bloqueio", ANULADA_DEVOLVIDA: "anulada devolvida", SEM_NOME_IGUAIS: "sem nome, mesmo lucro", ABERTA_NO_BLOQUEIO: "aberta no bloqueio", CASHOUT_FORA: "cash out (fora da lista)", CASA_RESTRITA: "conta restrita", LANCADA_A_MAO: "lançada à mão", SEM_JOGO_FORA: "sem o jogo (fora da lista)" };
var somaPsMes = (l) => r2(l.filter((x) => x.resultado !== "PENDENTE").reduce((s2, x) => s2 + x.lucro, 0));
function diaBr(ms2) {
  const d = new Date(ms2 - 3 * H);
  const dia = `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  return d.getUTCHours() || d.getUTCMinutes() ? `${dia} ${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : dia;
}
function conferirProstake(leitura, casas, apostasApp, mes, filtro2, agora = Date.now(), desdePonto, outrasContas, aoCasar) {
  const ini = Date.parse(`${mes}-01T03:00:00Z`);
  const [a, m] = mes.split("-").map(Number);
  const fim = Date.parse(`${m === 12 ? a + 1 : a}-${String(m === 12 ? 1 : m + 1).padStart(2, "0")}-01T03:00:00Z`);
  const folga = 10 * 24 * H;
  const daCasa = (c) => planilhaDaCasa(c, leitura.todas ?? leitura.escolhidas, leitura.destinos ?? leitura.escolhidas);
  const planilhas = leitura.escolhidas.map((p) => {
    const ligadas = casas.filter((c) => daCasa(c)?.id === p.id);
    const fp = filtro2?.[nomePlanilha(p.nome)];
    const foraDoFiltro = fp ? ligadas.filter((c) => fp.casas?.[c.id]?.incluida === false) : [];
    const casasDela = ligadas.filter((c) => !foraDoFiltro.includes(c));
    const desdeP = fp ? fp.desde : ini;
    const fimP = fp ? Infinity : fim;
    const primeiraDaCasa = (casaId) => {
      let t = Infinity;
      for (const x of apostasApp) if (x.casaId === casaId && x.data.getTime() < t) t = x.data.getTime();
      return Number.isFinite(t) ? t : null;
    };
    const autoDe = new Map(fp ? casasDela.map((c) => [c.id, primeiraDaCasa(c.id)]) : []);
    const desdeDe = (casaId) => {
      const manual = casaId != null ? fp?.casas?.[casaId]?.desde : void 0;
      if (manual != null) return manual;
      const p1 = casaId != null ? autoDe.get(casaId) : null;
      return p1 != null ? Math.max(desdeP, p1 - 6e4) : desdeP;
    };
    const iniJanela = Math.min(desdeP, ...casasDela.map((c) => desdeDe(c.id))) - folga;
    const porNomeLigadas = new Map(ligadas.map((c) => [nomeCasa(c.nome), c]));
    const porNome = /* @__PURE__ */ new Map();
    for (const c of casasDela) (porNome.get(nomeCasa(c.nome)) ?? porNome.set(nomeCasa(c.nome), []).get(nomeCasa(c.nome))).push(c);
    const inicioProprio = (c) => fp?.casas?.[c.id]?.desde ?? autoDe.get(c.id) ?? primeiraDaCasa(c.id);
    const ps = leitura.apostas.filter((x) => x.planilhaId === p.id);
    const psCasa = ps.filter((x) => !x.ajuste && !x.bonus && porNome.has(nomeCasa(x.casa)));
    const ajustesTodos = ps.filter((x) => x.ajuste);
    const reset = ajustesTodos.length ? ajustesTodos.map((x) => x.criadaEm).reduce((m2, x) => Date.parse(x) > Date.parse(m2) ? x : m2) : null;
    const lugar = (iso3, casaId) => {
      const t = Date.parse(iso3);
      const d = desdeDe(casaId);
      if (t >= d && t < fimP) return "dentro";
      return fp && t < d && t >= d - folga ? "antes" : "fora";
    };
    const psAlvo = psCasa.filter((x) => Date.parse(x.data) >= iniJanela && Date.parse(x.data) < fimP + folga);
    const semJogoIds = new Set(casasDela.filter((c) => c.semJogo).map((c) => c.id));
    const app = apostasApp.filter((x) => casasDela.some((c) => c.id === x.casaId) && x.data.getTime() >= iniJanela && x.data.getTime() < fimP + folga).map((x) => semJogoIds.has(x.casaId) ? { ...x, semJogo: true } : x);
    const casaIdDe = (px) => {
      const l = porNome.get(nomeCasa(px.casa));
      if (!l?.length) return void 0;
      if (l.length === 1) return l[0].id;
      const t = Date.parse(px.data);
      const ini2 = l.map((c) => ({ c, i: inicioProprio(c) }));
      const ja = ini2.filter((x) => x.i != null && x.i - 6e4 <= t + 24 * H).sort((a2, b) => b.i - a2.i);
      return (ja[0] ?? ini2.find((x) => x.i == null) ?? ini2.sort((a2, b) => a2.i - b.i)[0]).c.id;
    };
    const casasDoNome = (px) => porNome.get(nomeCasa(px.casa))?.map((c) => c.id);
    const noMes = (iso3, casaId) => lugar(iso3, casaId) === "dentro";
    const antesDaData = (it, casaId) => lugar(it.data, casaId) === "antes" && informativos.push({ ...it, tipo: "ANTES_DA_DATA", texto: `${it.texto}, antes da data da conferência (${TIPO_CURTO[it.tipo]})` });
    const { par: parDoApp, usadas, sobras } = casarApostas(app, psAlvo, casasDoNome, (id) => !!casasDela.find((c) => c.id === id)?.dataEhJogo);
    if (aoCasar) {
      for (const ap of app) if (parDoApp.has(ap.id)) aoCasar(parDoApp.get(ap.id), ap, lucroApp(ap));
    }
    const nomeDe = (casaId) => casasDela.find((c) => c.id === casaId)?.nome ?? "?";
    const restr = new Set(casasDela.filter((c) => c.restrita).map((c) => c.id));
    const dataApp = (ap) => parDoApp.get(ap.id)?.data ?? ap.data.toISOString();
    const txtApp = (ap) => `${ap.descricao} — ${ap.valor.toFixed(2)}${ap.odd ? ` @ ${ap.odd}` : ""} (${ap.resultado ? NOME_RES[ap.resultado] : "aberta"})`;
    const txtPs = (px) => `${px.evento}, ${px.mercado}: ${px.valor.toFixed(2)}${px.odd ? ` @ ${px.odd}` : ""} (${NOME_RES[px.resultado]})`;
    const lucroPs = (px) => px.resultado === "PENDENTE" ? null : r2(px.lucro);
    const itens = [];
    const informativos = [];
    const poe = (it, casaId) => noMes(it.data, casaId) ? itens.push(it) : antesDaData(it, casaId);
    const primeira = /* @__PURE__ */ new Map();
    for (const x of apostasApp) if (casasDela.some((c) => c.id === x.casaId)) primeira.set(x.casaId, Math.min(primeira.get(x.casaId) ?? Infinity, x.data.getTime()));
    const emSobra = /* @__PURE__ */ new Set([...sobras.map((e) => `a:${e.ap.id}`), ...sobras.map((e) => `p:${e.px.id}`)]);
    const usadaPor = new Map([...parDoApp].map(([apId, px]) => [px.id, apId]));
    const appPorIdSimples = new Map(app.map((x) => [x.id, x]));
    const jogoApp = (ap) => partesDescricao(ap.descricao).evento ?? ap.descricao.split(" — ").slice(0, 2).join(" — ");
    const resTxt = (ap) => ap.resultado ? NOME_RES[ap.resultado] : "aberta";
    const semTicket = (x) => x.replace(/\s*·\s*(Ticket|Bet) ID.*$/i, "").trim();
    const mercadoApp = (ap) => {
      const m2 = partesDescricao(ap.descricao).mercado;
      return m2 ? semTicket(m2) : null;
    };
    const oddFinal = (ap) => {
      const o = oddApp(ap);
      return o == null ? null : Math.round(o * 100) / 100;
    };
    const paraPlanilhar = (ap) => {
      const pa = partesDescricao(ap.descricao);
      const times = timesDoEvento(pa.evento);
      const merc = mercadoApp(ap) ?? "";
      const i = merc.lastIndexOf(": ");
      const mercado = i > 0 ? merc.slice(0, i) : merc, selecao = i > 0 ? merc.slice(i + 2) : "";
      const la = lucroApp(ap);
      const moeda = casasDela.find((c) => c.id === ap.casaId)?.moeda ?? p.moeda;
      const horaDaAposta = !casasDela.find((c) => c.id === ap.casaId)?.dataEhJogo;
      const dataHora = diaBr(ap.data.getTime());
      const odd = oddFinal(ap);
      const resultado = `${resTxt(ap)}${la != null ? ` (${la >= 0 ? "+" : ""}${la.toFixed(2)})` : ""}`;
      const jogo = times ? `${times[0]} x ${times[1]}` : semTicket(jogoApp(ap));
      const u2 = moeda === "USD" ? "US$" : "R$";
      const texto2 = [`${dataHora}${horaDaAposta ? " (hora da aposta)" : ""}`, jogo, mercado || "—", selecao || "—", odd != null ? `@ ${odd.toFixed(2)}` : "odd —", `${u2} ${ap.valor.toFixed(2)}`, resultado].join(" · ");
      return { dataHora, horaDaAposta, times, jogo, mercado, selecao, odd, valor: ap.valor, moeda, resultado, texto: texto2 };
    };
    const JANELA_CAND = 5 * 24 * H;
    const motivoPar = (ap, px) => {
      const m2 = [];
      const pa = partesDescricao(ap.descricao);
      const nome2 = semelhancaJogo(pa.evento, px.evento), merc = semelhanca(pa.mercado, px.mercado);
      if (nome2 == null) m2.push("a casa não dá o nome do jogo");
      else if (nome2 < NOME_MIN) m2.push("jogo diferente");
      if (nome2 != null && nome2 >= NOME_MIN && merc != null && merc < NOME_MIN) m2.push("mercado diferente");
      const sel = nome2 != null && nome2 >= NOME_MIN ? selecaoDiferente(pa.mercado, pa.evento, px.mercado, px.evento) : null;
      if (sel) m2.push(sel);
      if (Math.abs(px.valor - ap.valor) > 0.011) m2.push(`valor ${ap.valor.toFixed(2)} × ${px.valor.toFixed(2)}`);
      const oa = oddApp(ap), op = oddPs(px);
      if (oa != null && op != null && !oddsIguais(oa, op)) m2.push(`odd ${oa.toFixed(2)} × ${op.toFixed(2)}`);
      const dias = Math.abs(distJogo(px, ap.data.getTime())) / (24 * H);
      if (dias >= 1) m2.push(`data ${diaBr(ap.data.getTime())} × ${diaBr(Date.parse(px.data))}`);
      if (cashoutDevolvido(ap)) m2.push("cashout pelo mesmo valor (lucro 0)");
      const outro = usadaPor.get(px.id);
      if (outro && outro !== ap.id) m2.push(`a linha já casou com outra aposta da casa (${txtApp(appPorIdSimples.get(outro))}): lançada 2× na planilha?`);
      return m2.join("; ") || "igual em tudo, mas havia outra candidata igual (não dá para saber qual é qual)";
    };
    const pontos = (ap, px) => {
      const pa = partesDescricao(ap.descricao);
      const n2 = semelhancaJogo(pa.evento, px.evento) ?? 0, m2 = (semelhanca(pa.mercado, px.mercado) ?? 0) - (selecaoDiferente(pa.mercado, pa.evento, px.mercado, px.evento) ? 0.5 : 0);
      const v = Math.abs(px.valor - ap.valor) <= 0.011 ? 1 : 0;
      return n2 * 4 + m2 * 2 + v * 1.5 - Math.abs(distJogo(px, ap.data.getTime())) / (24 * H) / 5;
    };
    const candidataDoApp = (ap) => {
      const l = psCasa.filter((x) => (casasDoNome(x) ?? []).includes(ap.casaId) && Math.abs(distJogo(x, ap.data.getTime())) <= JANELA_CAND);
      const b = l.map((x) => ({ x, s: pontos(ap, x) })).sort((a2, c) => c.s - a2.s)[0]?.x;
      return b ? { texto: `${diaBr(Date.parse(b.data))} · ${txtPs(b)}`, motivo: motivoPar(ap, b) } : { texto: "", motivo: "nenhuma aposta desta casa na planilha em 5 dias" };
    };
    const candidataDaPlanilha = (px) => {
      const ids = casasDoNome(px) ?? [];
      const l = apostasApp.filter((x) => ids.includes(x.casaId) && Math.abs(distJogo(px, x.data.getTime())) <= JANELA_CAND);
      const b = l.map((x) => ({ x, s: pontos(x, px) })).sort((a2, c) => c.s - a2.s)[0]?.x;
      return b ? { texto: `${diaBr(b.data.getTime())} · ${txtApp(b)}`, motivo: motivoPar(b, px) } : { texto: "", motivo: "nenhuma aposta desta casa na extensão em 5 dias (a extensão não leu este período?)" };
    };
    const correcaoDaLinha = (ap, px, la, lp, oa) => {
      if (la == null || lp == null || !ap.resultado || px.resultado === "PENDENTE") return {};
      const casaRes = RES_PS[ap.resultado], plRes = RES_PS[px.resultado];
      const resultados = { planilha: { res: plRes, lucro: lp }, casa: { res: casaRes, lucro: la }, dif: r2(la - lp) };
      const mao = (semGravar) => ({ resultados, semGravar });
      if (Math.abs(px.valor - ap.valor) > 0.015) return mao("valor diferente na planilha: corrija à mão");
      if (ap.resultado === "CASHOUT" || px.resultado === "CASHOUT") return mao("cashout troca o valor da linha: corrija à mão");
      if (ap.freebet) return mao("freebet: corrija à mão");
      if (px.comissao != null && px.comissao !== 0) return mao("a linha tem comissão: corrija à mão");
      if (casasDela.find((c) => c.id === ap.casaId)?.moeda !== p.moeda) return mao("casa e planilha em moedas diferentes: corrija à mão");
      const novaOdd = oa != null && px.odd != null && Math.abs(oa - px.odd) > 0.02 && casaRes === "green";
      if (casaRes === plRes && Math.abs(la - lp) < 5e-3 && !novaOdd) return mao("só a odd difere: corrija à mão");
      const patch2 = { result: casaRes, profit_loss: la, commission_deducted: 0, ...novaOdd ? { odds: oa } : {} };
      const desfazer2 = { result: plRes, profit_loss: r2(px.lucro), commission_deducted: 0, ...novaOdd ? { odds: px.odd } : {} };
      return { resultados, gravar: { tipo: "corrigir", id: px.id, bankrollId: px.planilhaId, trava: plRes, patch: patch2 }, desfazer: desfazer2 };
    };
    for (const ap of app) {
      const px = parDoApp.get(ap.id);
      const la = lucroApp(ap);
      if (!px) {
        if (emSobra.has(`a:${ap.id}`)) continue;
        const curto = { casa: nomeDe(ap.casaId), data: ap.data.toISOString(), jogo: jogoApp(ap), valor: ap.valor, mercado: mercadoApp(ap), odd: oddFinal(ap), casaId: ap.casaId, apostaId: ap.idExterno || ap.id };
        if (cashoutDevolvido(ap)) {
          if (noMes(curto.data, ap.casaId)) informativos.push({ ...curto, tipo: "CASHOUT_DEVOLVIDO", impacto: 0, dif: "cashout pelo mesmo valor (lucro 0)", texto: `${txtApp(ap)}, cashout pelo mesmo valor apostado: não muda o lucro, não precisa planilhar` });
          continue;
        }
        if (ap.resultado === "CASHOUT") {
          if (noMes(curto.data, ap.casaId)) informativos.push({ ...curto, tipo: "CASHOUT_FORA", impacto: la ?? 0, dif: `cash out${la != null ? ` (${la.toFixed(2)})` : ""}`, texto: `${txtApp(ap)}, cash out: fica em "Fora da lista" (não precisa planilhar)` });
          continue;
        }
        if (/^oddsturbo:(aberta|resolvida):/.test(ap.idExterno ?? "") && !/ — /.test(ap.descricao.replace(/^Colar página — /, ""))) {
          if (noMes(curto.data, ap.casaId)) informativos.push({ ...curto, tipo: "SEM_JOGO_FORA", impacto: la ?? 0, dif: `${resTxt(ap)}${la != null ? ` (${la.toFixed(2)})` : ""}`, texto: `${txtApp(ap)}, a OddsTurbo não mostra o jogo: fica em "Fora da lista" do Planilhar (planilhe à mão se quiser)` });
          continue;
        }
        const cand = candidataDoApp(ap);
        const semNome = /bet id|bet slip/i.test(ap.descricao);
        const livre = semNome && psCasa.some((x) => !usadas.has(x.id) && (casasDoNome(x) ?? []).includes(ap.casaId) && Math.abs(distJogo(x, ap.data.getTime())) <= 48 * H);
        const parDeAnulada = (x) => (x.resultado === "VOID" || x.resultado === "PENDENTE") && Math.abs(x.valor - ap.valor) <= 0.015;
        if (livre && ap.resultado === "VOID" && la === 0 && !psCasa.some((x) => !usadas.has(x.id) && parDeAnulada(x) && (casasDoNome(x) ?? []).includes(ap.casaId) && Math.abs(distJogo(x, ap.data.getTime())) <= 48 * H)) {
          if (noMes(curto.data, ap.casaId)) informativos.push({ ...curto, tipo: "ANULADA_DEVOLVIDA", impacto: 0, dif: "anulada (dinheiro devolvido, lucro 0)", texto: `${txtApp(ap)}, anulada sem o nome do jogo: dinheiro devolvido, não muda o lucro` });
          continue;
        }
        if (livre) poe({ ...curto, tipo: "NAO_CASOU", impacto: la ?? 0, dif: "a casa não dá o nome do jogo e há linhas sem par na planilha nesses dias", candidata: cand, texto: `não consegui casar (a casa não dá o nome do jogo): ${txtApp(ap)}, mais parecida na planilha: ${cand.texto || "nenhuma"}` }, ap.casaId);
        else poe({ ...curto, tipo: "SO_NA_CASA", impacto: la ?? 0, ...ap.resultado == null ? { abertaNaCasa: true } : {}, dif: `${resTxt(ap)}${la != null ? ` (${la.toFixed(2)})` : ""}`, candidata: cand, copiar: paraPlanilhar(ap), texto: txtApp(ap) }, ap.casaId);
        continue;
      }
      if (lugar(px.data, ap.casaId) === "fora") continue;
      const lp = lucroPs(px);
      const base2 = { casa: nomeDe(ap.casaId), data: px.data, criadaEm: px.criadaEm, impacto: r2((la ?? 0) - (lp ?? 0)), jogo: px.evento, valor: ap.valor, casaId: ap.casaId, apostaId: ap.idExterno || ap.id };
      const difs = [];
      const centavos3 = Math.abs(px.valor - ap.valor) <= CENTAVOS + 1e-3 && la == null === (lp == null) && (la == null || Math.abs(la - lp) <= CENTAVOS * Math.max(1, (oddReal(ap.odd) ?? 1) - 1) + 1e-3);
      if (centavos3 && (Math.abs(px.valor - ap.valor) > 0.015 || la != null && Math.abs(la - lp) > 0.015)) {
        const oc = oddReal(ap.odd);
        if (oc == null || px.odd == null || Math.abs(oc - px.odd) <= 0.02) {
          const t = [Math.abs(px.valor - ap.valor) > 0.015 ? `valor ${ap.valor.toFixed(2)} × ${px.valor.toFixed(2)}` : "", la != null && Math.abs(la - lp) > 0.015 ? `resultado ${la.toFixed(2)} × ${lp.toFixed(2)}` : ""].filter(Boolean).join("; ");
          if (noMes(base2.data, ap.casaId)) informativos.push({ ...base2, tipo: "ARREDONDAMENTO", dif: t, texto: `${px.evento}, ${px.mercado}: centavos de arredondamento (${t})` });
          continue;
        }
      }
      {
        const oc = oddReal(ap.odd);
        const oddPerto = oc == null || px.odd == null || Math.abs(oc - px.odd) <= 0.01 + 1e-9;
        const ehOddsturbo = String(ap.idExterno ?? "").startsWith("oddsturbo:");
        if (ehOddsturbo && la != null && lp != null && la > 0 && lp > 0 && ap.resultado === px.resultado && oddPerto && Math.abs(px.valor - ap.valor) <= CENTAVOS + 1e-3 && Math.abs(la - lp) > 0.015 && Math.abs(la - lp) <= ap.valor * 5e-3 + 0.01) {
          const t = `resultado ${la.toFixed(2)} × ${lp.toFixed(2)} (odd da casa com 2 casas)`;
          if (noMes(base2.data, ap.casaId)) informativos.push({ ...base2, tipo: "ARREDONDAMENTO", dif: t, texto: `${px.evento}, ${px.mercado}: arredondamento da odd (${t})` });
          continue;
        }
      }
      if (Math.abs(px.valor - ap.valor) > 0.015) difs.push(`valor casa ${ap.valor.toFixed(2)} × planilha ${px.valor.toFixed(2)}`);
      const oa = oddReal(ap.odd);
      if (oa != null && px.odd != null && Math.abs(oa - px.odd) > 0.02) difs.push(`odd casa ${oa} × planilha ${px.odd}`);
      if (outrasContas?.has(px.id) && !difs.length) {
        if (noMes(base2.data, ap.casaId)) informativos.push({ ...base2, ...la == null && lp != null ? { semResultadoCasa: true, ...ap.foraDoEmJogo ? { foraDoEmJogo: true } : {} } : {}, tipo: "OUTRA_CONTA", pxId: px.id, texto: `${txtPs(px)}, de outra conta (marcada por você)` });
        continue;
      }
      if (la == null && lp != null && !difs.length) poe({ ...base2, pxId: px.id, ...ap.foraDoEmJogo ? { foraDoEmJogo: true } : {}, tipo: "SEM_RESULTADO_NA_CASA", dif: `aberta na extensão × ${NOME_RES[px.resultado]} na planilha`, texto: `${px.evento}, ${px.mercado}: aberta na extensão × ${NOME_RES[px.resultado]} na planilha (${lp.toFixed(2)})` }, ap.casaId);
      else if (la != null && lp == null && !difs.length) poe({ ...base2, tipo: "FALTA_MARCAR", dif: `${NOME_RES[ap.resultado]} na casa × pendente na planilha`, texto: `${px.evento}, ${px.mercado}: ${NOME_RES[ap.resultado]} na casa (${la.toFixed(2)}) × pendente na planilha` }, ap.casaId);
      else {
        if (la == null !== (lp == null) || la != null && lp != null && Math.abs(la - lp) > 0.015) difs.push(`resultado casa ${resTxt(ap)}${la != null ? ` (${la.toFixed(2)})` : ""} × planilha ${NOME_RES[px.resultado]}${lp != null ? ` (${lp.toFixed(2)})` : ""}`);
        if (difs.length) poe({ ...base2, tipo: "DIFERENTE", dif: difs.join("; "), texto: `${px.evento}, ${px.mercado}: ${difs.join("; ")}`, mercado: px.mercado || null, odd: px.odd, ...correcaoDaLinha(ap, px, la, lp, oa) }, ap.casaId);
      }
    }
    for (const px of psCasa) {
      const id = casaIdDe(px);
      if (usadas.has(px.id) || emSobra.has(`p:${px.id}`) || lugar(px.data, id) === "fora") continue;
      const imp = px.resultado === "PENDENTE" ? 0 : r2(-px.lucro);
      const curto = { casa: (porNome.get(nomeCasa(px.casa))?.length ?? 0) > 1 || restr.has(id) ? nomeDe(id) : px.casa, data: px.data, criadaEm: px.criadaEm, impacto: imp, jogo: px.evento, valor: px.valor, pxId: px.id, mercado: px.mercado, odd: px.odd, dif: `${NOME_RES[px.resultado]} na planilha${px.resultado === "PENDENTE" ? "" : ` (${r2(px.lucro).toFixed(2)})`}` };
      if (lugar(px.data, id) === "antes") {
        antesDaData({ ...curto, tipo: "SO_NA_PLANILHA", texto: txtPs(px) }, id);
        continue;
      }
      const ini1 = primeira.get(id);
      if (ini1 == null) informativos.push({ ...curto, tipo: "CASA_SEM_LEITURA", texto: `${txtPs(px)}, a extensão não lê as apostas desta casa` });
      else if (Date.parse(px.data) < ini1 - 24 * H) informativos.push({ ...curto, tipo: "ANTES_DA_LEITURA", texto: `${txtPs(px)}, antes da 1ª aposta lida desta casa` });
      else if (outrasContas?.has(px.id)) informativos.push({ ...curto, tipo: "OUTRA_CONTA", texto: `${txtPs(px)}, de outra conta (marcada por você)` });
      else itens.push({ ...curto, tipo: "SO_NA_PLANILHA", candidata: candidataDaPlanilha(px), texto: txtPs(px), ...px.resultado === "PENDENTE" ? { aberta: px.valor } : {} });
    }
    const grupoDe = /* @__PURE__ */ new Map();
    for (const e of sobras) {
      const ka = `a:${e.ap.id}`, kp = `p:${e.px.id}`;
      const g1 = grupoDe.get(ka), g2 = grupoDe.get(kp);
      const g = g1 && g2 && g1 !== g2 ? (g2.forEach((k) => (g1.add(k), grupoDe.set(k, g1))), g1) : g1 ?? g2 ?? /* @__PURE__ */ new Set();
      g.add(ka).add(kp);
      grupoDe.set(ka, g).set(kp, g);
    }
    const appPorId = new Map(app.map((x) => [`a:${x.id}`, x])), psPorId = new Map(psAlvo.map((x) => [`p:${x.id}`, x]));
    for (const g of new Set(grupoDe.values())) {
      const aps = [...g].map((k) => appPorId.get(k)).filter((x) => !!x);
      const pxs = [...g].map((k) => psPorId.get(k)).filter((x) => !!x);
      const datas = [...aps.map((x) => x.data.toISOString()), ...pxs.map((x) => x.data)];
      const cg = aps[0].casaId;
      const dentro = datas.some((d) => noMes(d, cg));
      if (!dentro && !datas.some((d) => lugar(d, cg) === "antes")) continue;
      const so = (iso3) => dentro ? noMes(iso3, cg) : lugar(iso3, cg) === "antes";
      const impacto = r2(aps.filter((x) => so(x.data.toISOString())).reduce((s2, x) => s2 + (lucroApp(x) ?? 0), 0) - pxs.filter((x) => so(x.data)).reduce((s2, x) => s2 + (lucroPs(x) ?? 0), 0));
      if (dentro && aps.every((x) => so(x.data.toISOString())) && pxs.every((x) => so(x.data))) {
        const anuladas = aps.filter((x) => x.resultado === "VOID" && lucroApp(x) === 0);
        const extra = aps.length - pxs.length;
        if (extra >= 0 && anuladas.length >= extra) {
          const sobram = anuladas.slice(0, extra);
          const resto = aps.filter((x) => !sobram.includes(x));
          const chave = (l, v) => `${v.toFixed(2)}:${l == null ? "aberta" : l.toFixed(2)}`;
          const ka = resto.map((x) => chave(lucroApp(x), x.valor)).sort().join("|");
          const kp = pxs.map((x) => chave(lucroPs(x), x.valor)).sort().join("|");
          if (ka === kp) {
            for (const x of sobram) informativos.push({ casa: nomeDe(x.casaId), data: x.data.toISOString(), jogo: jogoApp(x), valor: x.valor, mercado: mercadoApp(x), odd: oddFinal(x), tipo: "ANULADA_DEVOLVIDA", impacto: 0, dif: "anuladas (dinheiro devolvido, lucro 0)", texto: `${txtApp(x)}, anulada sem o nome do jogo: dinheiro devolvido, não muda o lucro` });
            const abertas = resto.every((x) => lucroApp(x) == null);
            informativos.push({ tipo: "SEM_NOME_IGUAIS", casa: nomeDe(cg), data: [...datas].sort()[0], impacto, valor: resto[0]?.valor ?? aps[0].valor, jogo: `${resto.length} ${resto.length === 1 ? "aposta" : "apostas"} sem o nome do jogo (${resto.map((x) => /Bet ID (\d+)/.exec(x.descricao)?.[1] ?? "?").join(", ")})`, dif: abertas ? "abertas na casa × pendentes na planilha: qualquer par dá o mesmo lucro" : "mesmos resultados dos dois lados: qualquer par dá o mesmo lucro", texto: `${resto.map(txtApp).join(" | ")} ⇄ planilha ${pxs.map(txtPs).join(" | ")}: ${abertas ? "abertas × pendentes" : "mesmos resultados"}, qualquer par dá o mesmo lucro` });
            continue;
          }
        }
      }
      const apsV = dentro && aps.some((x) => so(x.data.toISOString())) ? aps.filter((x) => so(x.data.toISOString())) : aps;
      const pxsV = dentro && pxs.some((x) => so(x.data)) ? pxs.filter((x) => so(x.data)) : pxs;
      const datasV = dentro ? [...apsV.map((x) => x.data.toISOString()), ...pxsV.map((x) => x.data)].filter((d) => so(d)) : datas;
      (dentro ? itens.push.bind(itens) : (it) => antesDaData({ ...it, data: datas.filter((d) => lugar(d, cg) === "antes").sort()[0] }, cg))({ tipo: "NAO_CASOU", casa: nomeDe(aps[0].casaId), data: (datasV.length ? datasV : datas).sort()[0], criadaEm: pxsV.map((x) => x.criadaEm).sort()[0], impacto, jogo: apsV.every((x) => partesDescricao(x.descricao).evento == null) ? `${apsV.length === 1 ? "aposta" : `${apsV.length} apostas`} sem o nome do jogo (${apsV.map((x) => /Bet ID (\d+)/.exec(x.descricao)?.[1] ?? "?").join(", ")})` : jogoApp(apsV.find((x) => partesDescricao(x.descricao).evento != null)), valor: apsV[0].valor, dif: `${apsV.length} na casa × ${pxsV.length} na planilha com o mesmo valor e data${apsV.some((x) => partesDescricao(x.descricao).evento == null) ? " (a casa não dá o nome do jogo)" : ""}`, candidata: { texto: pxsV.slice(0, 3).map((x) => `${diaBr(Date.parse(x.data))} · ${txtPs(x)}`).join(" | ") + (pxsV.length > 3 ? ` | +${pxsV.length - 3}` : ""), motivo: "valor e data iguais; nada separa qual é qual" }, iguais: { nCasa: apsV.length, nPlanilha: pxsV.length, idsCasa: apsV.map((x) => /Bet ID (\d+)/.exec(x.descricao)?.[1] ?? x.idExterno ?? x.id), planilha: pxsV.map((x) => ({ data: x.data, jogo: x.evento, mercado: x.mercado, odd: x.odd ?? null, res: NOME_RES[x.resultado] })) }, texto: `não consegui casar (só valor e data iguais): casa ${apsV.map(txtApp).join(" | ")} ⇄ planilha ${pxsV.map(txtPs).join(" | ")}` });
    }
    const nomesRestr = new Set([...restr].map(nomeDe));
    if (nomesRestr.size) {
      for (const i of informativos) if (nomesRestr.has(i.casa) && i.tipo !== "ANTES_DA_DATA") i.impacto = 0;
      for (let k = itens.length - 1; k >= 0; k--) {
        const i = itens[k];
        if (!nomesRestr.has(i.casa)) continue;
        itens.splice(k, 1);
        const { copiar: _c, candidata: _d, ...resto } = i;
        informativos.push({ ...resto, tipo: "CASA_RESTRITA", tipoOriginal: i.tipo, impactoDinheiro: i.impacto, impacto: 0, texto: `${i.texto}, resultado não disponível (conta restrita): vale o da planilha` });
      }
    }
    const nomesSemJogo = new Set([...semJogoIds].map(nomeDe).map(nomeCasa));
    for (let k = itens.length - 1; k >= 0; k--) {
      const i = itens[k];
      if (i.tipo !== "SO_NA_PLANILHA" || !nomesSemJogo.has(nomeCasa(i.casa)) || /bloq|block/i.test(`${i.jogo ?? ""} ${i.texto}`)) continue;
      itens.splice(k, 1);
      const { candidata: _d, pxId: _p, ...resto } = i;
      informativos.push({ ...resto, tipo: "LANCADA_A_MAO", tipoOriginal: i.tipo, impactoDinheiro: i.impacto, impacto: i.impacto, texto: `${i.texto}, lançada à mão (a casa não mostra o jogo; nenhuma aposta aberta com a mesma odd e valor)` });
    }
    itens.sort((x, y) => x.data.localeCompare(y.data));
    informativos.sort((x, y) => x.data.localeCompare(y.data));
    const painel = mesProstake(leitura.apostas, p.id, mes);
    const doMes = ps.filter((x) => mesBrasiliaIso(x.data) === mes);
    const outrasCasas = doMes.filter((x) => !x.ajuste && !porNomeLigadas.has(nomeCasa(x.casa)));
    const appMes = app.filter((ap) => noMes(dataApp(ap), ap.casaId));
    const psCasasMes = psCasa.filter((x) => noMes(x.data, casaIdDe(x)));
    const lucroMesPlanilha = somaPsMes(doMes.filter((x) => !x.ajuste && porNomeLigadas.has(nomeCasa(x.casa))));
    const lucroDesdePonto = desdePonto == null ? null : somaPsMes(ps.filter((x) => !x.ajuste && porNomeLigadas.has(nomeCasa(x.casa)) && Date.parse(x.data) >= desdePonto));
    const lucroTodasDesdePonto = desdePonto == null ? null : somaPsMes(ps.filter((x) => !x.ajuste && Date.parse(x.data) >= desdePonto));
    const outrasCasasDesdePonto = desdePonto == null ? null : somaPsMes(ps.filter((x) => !x.ajuste && !porNomeLigadas.has(nomeCasa(x.casa)) && Date.parse(x.data) >= desdePonto));
    const ajustesDesdePonto = desdePonto == null ? null : ps.filter((x) => x.ajuste && Date.parse(x.data) >= desdePonto).map((x) => ({ data: x.data, criadaEm: x.criadaEm, texto: x.evento, lucro: x.lucro }));
    const sobraRestr = new Set(sobras.filter((e) => restr.has(e.ap.casaId)).map((e) => e.px.id));
    const daRestrita = (x) => {
      if (!restr.size) return false;
      const apId = usadaPor.get(x.id);
      if (apId) return restr.has(appPorIdSimples.get(apId)?.casaId ?? "");
      if (emSobra.has(`p:${x.id}`)) return sobraRestr.has(x.id);
      return restr.has(casaIdDe(x) ?? "");
    };
    const somaPs = (l) => r2(l.filter((x) => x.resultado !== "PENDENTE").reduce((s2, x) => s2 + x.lucro, 0));
    const somaApp = (l) => r2(l.reduce((s2, x) => s2 + (lucroApp(x) ?? 0), 0));
    const comparacao = { planilha: { lucro: somaPs(psCasasMes), volume: r2(psCasasMes.reduce((s2, x) => s2 + x.valor, 0)), total: psCasasMes.length }, app: { lucro: r2(somaApp(appMes.filter((ap) => !restr.has(ap.casaId))) + somaPs(psCasasMes.filter(daRestrita))), volume: r2(appMes.reduce((s2, x) => s2 + (x.freebet ? 0 : x.valor), 0)), total: appMes.length } };
    const diferenca = r2(comparacao.app.lucro - comparacao.planilha.lucro);
    const explicado = r2([...itens, ...informativos].filter((i) => i.tipo !== "ANTES_DA_DATA").reduce((s2, i) => s2 + i.impacto, 0));
    const arredondamento = r2(informativos.filter((i) => i.tipo === "ARREDONDAMENTO").reduce((s2, i) => s2 + i.impacto, 0));
    const foraDaConta = r2(informativos.filter((i) => i.tipo === "CASHOUT_FORA" || i.tipo === "OUTRA_CONTA" || i.tipo === "LANCADA_A_MAO").reduce((s2, i) => s2 + i.impacto, 0));
    const lucroMes = { ...arredondamento ? { arredondamento } : {}, ...foraDaConta ? { foraDaConta } : {}, planilha: comparacao.planilha.lucro, app: comparacao.app.lucro, diferenca, explicado, naoExplicado: r2(diferenca - explicado) };
    const criadaApp = (ap) => parDoApp.get(ap.id)?.criadaEm ?? ap.data.toISOString();
    let desdeAjuste = null;
    if (!fp && reset && Date.parse(reset) > ini && Date.parse(reset) < fim) {
      const t = Date.parse(reset);
      const pl = somaPs(psCasasMes.filter((x) => Date.parse(x.criadaEm) >= t));
      const ap = somaApp(appMes.filter((x) => Date.parse(criadaApp(x)) >= t));
      desdeAjuste = { desde: reset, planilha: pl, app: ap, diferenca: r2(ap - pl), itens: itens.filter((i) => Date.parse(i.criadaEm ?? i.data) >= t).length };
    }
    let saldoAtual = null;
    if (p.inicial != null) {
      const lucro = r2(ps.filter((x) => x.resultado !== "PENDENTE").reduce((s2, x) => s2 + x.lucro, p.lucroAnterior ?? 0));
      saldoAtual = { inicial: p.inicial, lucro, saldo: r2(p.inicial + lucro), ...p.apostasAnteriores ? { antigasSomadas: p.apostasAnteriores } : {} };
    }
    const comecaEm = fp && iniJanela + folga > agora ? new Date(iniJanela + folga).toISOString() : null;
    if (comecaEm) itens.length = informativos.length = 0;
    const bateu = comecaEm ? true : casasDela.length > 0 && itens.length === 0 && Math.abs(soma([diferenca, -arredondamento, -foraDaConta])) < 0.01;
    const u = p.moeda === "USD" ? "US$" : "R$";
    const f = (x) => `${u} ${x.toFixed(2).replace(".", ",")}`;
    const quando = fp ? `lucro desde ${diaBr(desdeP)}${casasDela.some((c) => desdeDe(c.id) !== desdeP) ? " (datas por casa)" : ""}` : "lucro do mês";
    const linha2 = comecaEm ? `${p.nome}: conferência começa em ${diaBr(iniJanela + folga)}` : !casasDela.length ? foraDoFiltro.length ? "todas as casas desta planilha estão fora do filtro" : "nenhuma casa da extensão ligada a esta planilha" : `${quando}: planilha ${f(lucroMes.planilha)} × app ${f(lucroMes.app)}${Math.abs(diferenca) < 0.01 ? " = bate" : Math.abs(soma([diferenca, -arredondamento])) < 0.01 ? ` = bate (centavos de arredondamento: ${f(diferenca)})` : Math.abs(soma([diferenca, -arredondamento, -foraDaConta])) < 0.01 ? ` = bate (fora da conta: ${f(foraDaConta)} de cash out/outra conta)` : ` (diferença ${f(diferenca)}${itens.length + informativos.filter((i) => i.tipo !== "ANTES_DA_DATA").length ? `; a lista explica ${f(explicado)}` : ""})`}`;
    return { planilha: { id: p.id, nome: p.nome, moeda: p.moeda, unidade: p.unidade }, casas: casasDela.map((c) => c.nome), painel, ajustes: doMes.filter((x) => x.ajuste).map((x) => ({ data: x.data, texto: x.evento, lucro: x.lucro })), outrasCasas: { quantidade: outrasCasas.length, lucro: r2(outrasCasas.filter((x) => x.resultado !== "PENDENTE").reduce((s2, x) => s2 + x.lucro, 0)), nomes: [...new Set(outrasCasas.map((x) => x.casa))] }, comparacao, lucroMes, lucroMesPlanilha, lucroDesdePonto, lucroTodasDesdePonto, outrasCasasDesdePonto, ajustesDesdePonto, periodo: fp ? { desde: new Date(desdeP).toISOString(), casas: casasDela.map((c) => ({ id: c.id, nome: c.nome, desde: new Date(desdeDe(c.id)).toISOString(), auto: fp.casas?.[c.id]?.desde == null && desdeDe(c.id) !== desdeP })), foraDoFiltro: foraDoFiltro.map((c) => c.nome) } : null, comecaEm, desdeAjuste, reset, itens, informativos, outrasContas: resumoOutras(informativos), saldoAtual, linha: linha2, bateu };
  });
  return { mes, planilhas, avisos: leitura.avisos, naoAchadas: leitura.naoAchadas, casasSemPlanilha: casas.filter((c) => !leitura.escolhidas.some((p) => p.id === daCasa(c)?.id)).map((c) => c.nome) };
}
function resumoOutras(informativos) {
  const l = informativos.filter((i) => i.tipo === "OUTRA_CONTA");
  return { quantidade: l.length, valor: r2(l.reduce((s2, i) => s2 + (i.valor ?? 0), 0)), lucro: r2(l.reduce((s2, i) => s2 - i.impacto, 0)) };
}
init_define_process_env();
var OUTROS = [];
var norm = (s2) => s2.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
var OUTROS_N = new Set(OUTROS.map(norm));
var ehOutros = (nome2) => OUTROS_N.has(norm(nome2));
var TOL = 0.05;
var MARGEM_BATE = 50;
function variacaoDolar(p, cambio, hoje) {
  const temPonto = p.cotacao != null && p.usd > 0;
  let v = temPonto ? p.usd * (hoje - p.cotacao) : 0;
  let usdC = temPonto ? p.usd : 0;
  let brlC = temPonto ? p.usd * p.cotacao : 0;
  for (const e of cambio) {
    if (!(e.usd > 0) || !(e.brl >= 0)) continue;
    v += (e.tipo === "COMPRA" ? 1 : -1) * e.usd * (hoje - e.brl / e.usd);
    if (e.tipo === "COMPRA") {
      usdC += e.usd;
      brlC += e.brl;
    }
  }
  return { valor: arred(v), custoMedio: usdC > 0 ? Math.round(brlC / usdC * 1e4) / 1e4 : null };
}
function textoDolar(pp, cambio, hoje, custoMedio) {
  const conv = cambio.filter((x) => x.usd > 0).length;
  if (pp.cotacao != null && pp.usd > 0 && !conv) return `Variação do dólar da base (US$ ${pp.usd.toFixed(2)} × (${hoje.toFixed(4)} − ${pp.cotacao.toFixed(4)}))`;
  return `Variação do dólar${pp.usd > 0 && pp.cotacao != null ? ` da base (US$ ${pp.usd.toFixed(2)} a ${pp.cotacao.toFixed(4)})` : ""}${conv ? ` e de ${conv} ${conv === 1 ? "conversão" : "conversões"} R$ → US$` : ""}${custoMedio != null ? ` (custo médio ${custoMedio.toFixed(4)} × hoje ${hoje.toFixed(4)})` : ""}`;
}
function conferirDinheiro(e) {
  const real = soma(e.partes.map((p) => p.valor));
  const pp = e.pontoPartida;
  if (!pp || pp.origem === "provisoria") return { status: "SEM_BASE", mes: e.mes, motivo: "sem ponto de partida (valor e data), preencha na tela Lucro", real, partes: e.partes };
  const usd = e.planilhas.some((p) => p.moeda === "USD") || pp.usd > 0 || e.cambio.length > 0;
  if (usd && e.cotacao == null) return { status: "SEM_COTACAO", mes: e.mes, motivo: "sem a cotação do dólar agora", real, partes: e.partes };
  const c = e.cotacao ?? 0;
  const m = (p, v) => `${p.moeda === "USD" ? "US$" : "R$"} ${v.toFixed(2)}`;
  const paineis = e.planilhas.map((p) => {
    const ajustes2 = arred((p.ajustes ?? []).reduce((s2, a) => s2 + a.valor, 0));
    const painel = p.painel ?? null;
    return { nome: p.nome, moeda: p.moeda, painel, apostas: arred(p.lucro), ajustes: ajustes2, outrasCasas: arred(p.outrasCasas ?? 0), confere: painel == null ? null : Math.abs(soma([p.lucro, ajustes2, -painel])) < TOL };
  });
  const linhas = e.planilhas.map((p, i) => {
    const pn = paineis[i];
    const det = [p.moeda === "USD" ? `US$ ${p.lucro.toFixed(2)} × ${c.toFixed(4)}` : "", pn.outrasCasas ? `com casas fora da extensão ${m(p, pn.outrasCasas)}` : "", pn.painel != null ? `ProStake mostra ${m(p, pn.painel)}${pn.ajustes ? ` com o ajuste ${m(p, pn.ajustes)}` : ""}${pn.confere ? "" : ": NÃO CONFERE"}` : ""].filter(Boolean);
    return { texto: `${p.nome}${det.length ? ` (${det.join("; ")})` : ""}`, valor: p.moeda === "USD" ? arred(p.lucro * c) : arred(p.lucro) };
  });
  const ajustes = e.planilhas.flatMap((p) => (p.ajustes ?? []).map((a) => ({ data: a.data, planilha: p.nome, moeda: p.moeda, valorMoeda: arred(a.valor), valor: p.moeda === "USD" ? arred(a.valor * c) : arred(a.valor) })));
  const lucroPlanilha = soma([...linhas.map((l) => l.valor), ...ajustes.map((a) => a.valor)]);
  const externos = arred(e.externos);
  const gastos = arred(Math.max(0, e.saidas ?? 0));
  const entradas = soma([externos, gastos]) > 0 ? soma([externos, gastos]) : 0;
  const retirada = arred(e.retirada ?? 0);
  const resta = arred(e.sobraMes?.resta ?? 0);
  const lucroReal = soma([real, -pp.valor, -externos, retirada, -resta]);
  const diferenca = soma([lucroReal, -lucroPlanilha]);
  const dolar = variacaoDolar(pp, e.cambio, c);
  const causas = [{ texto: textoDolar(pp, e.cambio, c, dolar.custoMedio), valor: dolar.valor }, ...(e.bloqueios ?? []).map((b) => ({ texto: b.texto, valor: arred(b.valor) })), { texto: "Taxas da P2P", valor: arred(-Math.abs(e.taxasP2P)) }, { texto: "Depósito/saque não classificado", valor: arred(e.naoClassificados) }, { texto: "Apostas abertas não lidas pela extensão", valor: arred(e.apostasNaoLidas) }, { texto: "Apostas abertas na extensão que já têm resultado na planilha (a extensão ainda não leu)", valor: arred(e.semResultado ?? 0) }, { texto: "Apostas já fechadas na casa e ainda pendentes na planilha (clique em Corrigir)", valor: arred(e.faltaMarcar ?? 0) }].filter((x) => x.valor !== 0);
  const semExplicacao = soma([diferenca, ...causas.map((x) => -x.valor)]);
  const bate = Math.abs(semExplicacao) <= MARGEM_BATE + 1e-9;
  const sobraInfo = semExplicacao > MARGEM_BATE + 1e-9 ? semExplicacao : null;
  const status = bate || sobraInfo != null ? "BATEU" : "DIFERENCA";
  const esperado = soma([pp.valor, externos, -retirada, resta, lucroPlanilha]);
  return { status, mes: e.mes, pontoPartida: pp, lucroReal, lucroPlanilha, linhas, ajustes, externos, gastos, entradas, retirada, paineis, esperado, real, diferenca, causas, semExplicacao, ...bate ? { sobra: Math.abs(semExplicacao) < TOL ? 0 : semExplicacao } : {}, ...sobraInfo != null ? { sobraInfo } : {}, custoMedio: dolar.custoMedio, partes: e.partes, ...e.sobraMes ? { sobraMes: e.sobraMes } : {} };
}
var TIPO_PLANILHAR = "planilhas-planilhar";
var PLANILHAS_PADRAO = [];
var MAIS_NOVO2 = [{ criadoEm: "desc" }, { id: "desc" }];
var ErroEscolha = class extends Error {
};
var limpaNomes = (v) => Array.isArray(v) ? [...new Map(v.filter((x) => typeof x === "string" && !!x.trim()).map((x) => [nomePlanilha(x), x.trim().slice(0, 80)])).values()] : null;
async function planilhasConferir(db) {
  const c = await db.configuracao.findUnique({ where: { id: "singleton" }, select: { prostakePlanilhas: true } });
  return c?.prostakePlanilhas?.length ? c.prostakePlanilhas : PLANILHAS_PADRAO;
}
async function planilhasPlanilhar(db) {
  const local = globalThis.chrome?.storage?.local;
  if (local) {
    const l = await local.get(["planilhasDesmarcadas", "amigosPlanilhas"]);
    const ids = new Set(Array.isArray(l.planilhasDesmarcadas) ? l.planilhasDesmarcadas.map(String) : []);
    const fora2 = new Set((Array.isArray(l.amigosPlanilhas) ? l.amigosPlanilhas : []).filter((p) => ids.has(String(p?.id))).map((p) => String(p?.nome ?? "").trim().toLowerCase()));
    return (await planilhasConferir(db)).filter((n2) => !fora2.has(n2.trim().toLowerCase()));
  }
  const r = await db.backup.findFirst({ where: { tipo: TIPO_PLANILHAR }, orderBy: MAIS_NOVO2, select: { arquivoUrl: true } });
  let lista2 = null;
  try {
    lista2 = r?.arquivoUrl ? limpaNomes(JSON.parse(r.arquivoUrl)?.planilhar) : null;
  } catch {
    lista2 = null;
  }
  return (lista2 ?? await planilhasConferir(db)).filter((n2) => !ehPlanilhaVip(n2));
}
async function planilhasLidas(db) {
  const l = await db.prostakeLeitura.findFirst({ orderBy: { lidaEm: "desc" }, select: { planilhas: true } });
  return (l?.planilhas ?? []).filter((p) => typeof p?.nome === "string").map((p) => ({ nome: p.nome, moeda: p.moeda === "BRL" ? "BRL" : "USD" }));
}
var comoPlanilha = (p) => ({ id: nomePlanilha(p.nome), nome: p.nome, moeda: p.moeda, unidade: null });
var casasDaEscolha = (db) => db.casa.findMany({ where: { arquivada: false }, select: { id: true, nome: true, moeda: true, planilhaProstake: true }, orderBy: { nome: "asc" } });
function destinoDe(c, lidas, planilhar3) {
  const dest = lidas.filter((p) => planilhar3.some((n2) => nomePlanilha(n2) === nomePlanilha(p.nome)) && !ehPlanilhaVip(p.nome)).map(comoPlanilha);
  return planilhaDaCasa({ id: c.id, nome: c.nome, moeda: c.moeda, planilha: c.planilhaProstake, dataEhJogo: false }, dest)?.nome ?? null;
}
async function telaPlanilhas(db) {
  const [lidas, conferir, planilhar3, casas, mapa] = await Promise.all([planilhasLidas(db), planilhasConferir(db), planilhasPlanilhar(db), casasDaEscolha(db), lerContas(db)]);
  const tem = (lista2, nome2) => lista2.some((n2) => nomePlanilha(n2) === nomePlanilha(nome2));
  const vistas = new Set(lidas.map((p) => nomePlanilha(p.nome)));
  return { lidaAinda: lidas.length > 0, planilhas: [...lidas.map((p) => ({ nome: p.nome, moeda: p.moeda, conferir: tem(conferir, p.nome), planilhar: tem(planilhar3, p.nome), vip: ehPlanilhaVip(p.nome), sumida: false })), ...[...new Map([...conferir, ...planilhar3].filter((n2) => !vistas.has(nomePlanilha(n2))).map((n2) => [nomePlanilha(n2), n2])).values()].map((n2) => ({ nome: n2, moeda: null, conferir: tem(conferir, n2), planilhar: tem(planilhar3, n2), vip: ehPlanilhaVip(n2), sumida: true }))], casas: casas.filter((c) => !ehOutros(c.nome) && !mapa[c.id]?.encerradaEm).map((c) => ({ id: c.id, nome: c.nome, moeda: c.moeda, perfil: perfilDe(mapa, c.id), escolhida: c.planilhaProstake, destino: destinoDe(c, lidas, planilhar3) })) };
}
async function salvarPlanilhas(db, pedido) {
  const conferirNovo = pedido.conferir ? limpaNomes(pedido.conferir) : null;
  const planilharNovo = pedido.planilhar ? limpaNomes(pedido.planilhar) : null;
  if (planilharNovo?.some(ehPlanilhaVip)) throw new ErroEscolha("A planilha do grupo VIP não pode receber apostas daqui: o bot do Telegram grava nela.");
  if (conferirNovo && !conferirNovo.length) throw new ErroEscolha("Marque pelo menos uma planilha em Conferir (o lucro do mês vem dela).");
  return db.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(4120413)`;
    const [lidas, planilharAntes, casas] = await Promise.all([planilhasLidas(tx), planilhasPlanilhar(tx), casasDaEscolha(tx)]);
    if (planilharNovo && !lidas.length) throw new ErroEscolha("Rode o Atualizar tudo com o ProStake ligado antes: a lista das planilhas vem dessa leitura.");
    let fixadas = 0;
    for (const c of casas) {
      if (c.planilhaProstake || ehOutros(c.nome)) continue;
      const hoje = destinoDe(c, lidas, planilharAntes);
      if (!hoje) continue;
      await tx.casa.update({ where: { id: c.id }, data: { planilhaProstake: hoje } });
      fixadas++;
    }
    await tx.backup.create({ data: { tipo: TIPO_PLANILHAR, arquivoUrl: JSON.stringify({ planilhar: planilharNovo ?? planilharAntes }), criadoEm: /* @__PURE__ */ new Date() } });
    const velhos = await tx.backup.findMany({ where: { tipo: TIPO_PLANILHAR }, orderBy: MAIS_NOVO2, skip: 20, select: { id: true } });
    if (velhos.length) await tx.backup.deleteMany({ where: { id: { in: velhos.map((v) => v.id) } } });
    if (conferirNovo) await tx.configuracao.upsert({ where: { id: "singleton" }, update: { prostakePlanilhas: conferirNovo }, create: { id: "singleton", prostakePlanilhas: conferirNovo } });
    return { conferir: conferirNovo ?? await planilhasConferir(tx), planilhar: planilharNovo ?? planilharAntes, fixadas };
  });
}
async function escolherPlanilhaDaCasa(db, casaId, planilha) {
  const nome2 = planilha?.trim() || null;
  if (nome2 && ehPlanilhaVip(nome2)) throw new ErroEscolha("A planilha do grupo VIP não pode receber apostas daqui: o bot do Telegram grava nela.");
  if (nome2 && !(await planilhasPlanilhar(db)).some((n2) => nomePlanilha(n2) === nomePlanilha(nome2))) throw new ErroEscolha(`"${nome2}" não está marcada em Planilhar.`);
  const casa = await db.casa.findUnique({ where: { id: casaId }, select: { id: true, nome: true, moeda: true } });
  if (!casa) throw new ErroEscolha("Casa não encontrada.");
  const lida = nome2 ? (await planilhasLidas(db)).find((p) => nomePlanilha(p.nome) === nomePlanilha(nome2)) : null;
  if (nome2 && !lida) throw new ErroEscolha(`"${nome2}" não veio na última leitura do ProStake: rode o Atualizar tudo antes.`);
  if (lida && lida.moeda !== casa.moeda) throw new ErroEscolha(`"${nome2}" é em ${lida.moeda === "USD" ? "US$" : "R$"} e ${casa.nome} é em ${casa.moeda === "USD" ? "US$" : "R$"}.`);
  await db.casa.update({ where: { id: casaId }, data: { planilhaProstake: nome2 } });
  return { casaId, planilha: nome2 };
}
function lerFiltrosJson(v) {
  const o = v && typeof v === "object" ? v : {};
  return { planilhas: { ...o.planilhas ?? {} }, pontoConferido: { ...o.pontoConferido ?? {} }, outrasContas: { ...o.outrasContas ?? {} } };
}
async function lerFiltros(db) {
  const c = await db.configuracao.findUnique({ where: { id: "singleton" }, select: { prostakeFiltros: true } });
  return lerFiltrosJson(c?.prostakeFiltros);
}
async function gravarFiltros(db, f) {
  const json2 = JSON.parse(JSON.stringify(f));
  await db.configuracao.upsert({ where: { id: "singleton" }, update: { prostakeFiltros: json2 }, create: { id: "singleton", prostakeFiltros: json2 } });
}
async function mudarFiltros(db, mudar) {
  return db.$transaction(async (tx) => {
    await tx.configuracao.upsert({ where: { id: "singleton" }, update: {}, create: { id: "singleton" } });
    const [linha2] = await tx.$queryRaw`SELECT "prostakeFiltros" AS f FROM "Configuracao" WHERE id = 'singleton' FOR UPDATE`;
    const f = lerFiltrosJson(linha2?.f);
    mudar(f);
    await gravarFiltros(tx, f);
    return f;
  });
}
function desdePadrao(reset, agora) {
  return reset ?? inicioDoMes(mesBrasilia(agora)).toISOString();
}
function filtroEfetivo(f, planilhas, agora) {
  const filtro2 = {};
  const novas = {};
  for (const p of planilhas) {
    const k = nomePlanilha(p.nome);
    let s2 = f.planilhas[k];
    if (!s2?.desde || !Number.isFinite(Date.parse(s2.desde))) novas[k] = s2 = { desde: desdePadrao(p.reset, agora), casas: s2?.casas ?? {} };
    const casas = {};
    for (const [id, c] of Object.entries(s2.casas ?? {})) {
      const d = c?.desde ? Date.parse(c.desde) : NaN;
      casas[id] = { incluida: c?.incluida !== false, desde: Number.isFinite(d) ? d : null };
    }
    filtro2[k] = { desde: Date.parse(s2.desde), casas };
  }
  return { filtro: filtro2, novas };
}
function viraFiltros(mesNovo, agora) {
  if (mesNovo === mesBrasilia(agora)) return true;
  const amanha = new Date(agora.getTime() + 24 * 36e5);
  return mesBrasilia(amanha) !== mesBrasilia(agora) && mesNovo === mesBrasilia(amanha);
}
async function filtrosNoMesNovo(db, mesNovo, agora = /* @__PURE__ */ new Date()) {
  if (!viraFiltros(mesNovo, agora)) return null;
  const cfg = await db.configuracao.findUnique({ where: { id: "singleton" }, select: { prostakePlanilhas: true } });
  const escolhidas = (cfg?.prostakePlanilhas?.length ? cfg.prostakePlanilhas : []).map(nomePlanilha);
  const desde = inicioDoMes(mesNovo).toISOString();
  return mudarFiltros(db, (f) => {
    for (const k of /* @__PURE__ */ new Set([...Object.keys(f.planilhas), ...escolhidas])) f.planilhas[k] = { desde, casas: {} };
  });
}
async function filtrosParaTela(db, agora = /* @__PURE__ */ new Date()) {
  const [salvos, cfg, ultima2, casasDb, planilhar3] = await Promise.all([lerFiltros(db), db.configuracao.findUnique({ where: { id: "singleton" }, select: { prostakePlanilhas: true } }), db.prostakeLeitura.findFirst({ orderBy: { lidaEm: "desc" }, select: { planilhas: true, relatorio: true } }), db.casa.findMany({ where: { arquivada: false }, select: { id: true, nome: true, moeda: true, planilhaProstake: true }, orderBy: { nome: "asc" } }), planilhasPlanilhar(db)]);
  const escolhidas = cfg?.prostakePlanilhas?.length ? cfg.prostakePlanilhas : [];
  const lidas = (ultima2?.planilhas ?? []).filter((p) => escolhidas.some((e) => nomePlanilha(e) === nomePlanilha(p.nome)));
  const rel = ultima2?.relatorio ?? {};
  const comoPs = (p) => ({ id: nomePlanilha(p.nome), nome: p.nome, moeda: p.moeda === "BRL" ? "BRL" : "USD", unidade: null });
  const ps = lidas.map(comoPs);
  const psDest = (ultima2?.planilhas ?? []).filter((p) => planilhar3.some((n2) => nomePlanilha(n2) === nomePlanilha(p.nome))).map(comoPs);
  const b = new Date(agora.getTime() - 3 * 36e5);
  const hoje = new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate(), 3)).toISOString();
  return ps.map((p) => {
    const k = p.id;
    const doRel = rel.planilhas?.find((x) => nomePlanilha(x.planilha.nome) === k);
    const reset = doRel?.reset ?? null;
    const s2 = salvos.planilhas[k];
    const casas = casasDb.filter((c) => !ehOutros(c.nome) && planilhaDaCasa({ id: c.id, nome: c.nome, moeda: c.moeda, planilha: c.planilhaProstake, dataEhJogo: false }, ps, psDest)?.id === k).map((c) => ({ id: c.id, nome: c.nome, incluida: s2?.casas?.[c.id]?.incluida !== false, desde: s2?.casas?.[c.id]?.desde ?? null }));
    return { planilha: p.nome, chave: k, moeda: p.moeda, desde: s2?.desde ?? desdePadrao(reset, agora), escolhida: !!s2?.desde, atalhos: { inicioMes: inicioDoMes(mesBrasilia(agora)).toISOString(), ultimoAjuste: reset, ultimoPonto: salvos.pontoConferido[k] ?? null, hoje }, casas, outras: [...new Set(doRel?.outrasCasas?.nomes ?? [])].sort((a, b2) => a.localeCompare(b2, "pt-BR")) };
  });
}
async function stakeDesdeNosFiltros(db, agora = /* @__PURE__ */ new Date()) {
  const datas = (await filtrosParaTela(db, agora)).flatMap((p) => p.casas.filter((c) => c.incluida && nomeCasa(c.nome) === "stake").map((c) => c.desde ?? p.desde));
  const ok = datas.filter((d) => Number.isFinite(Date.parse(d)));
  return ok.length ? ok.reduce((a, b) => Date.parse(b) < Date.parse(a) ? b : a) : null;
}
async function salvarFiltroPlanilha(db, nome2, mud, agora = /* @__PURE__ */ new Date()) {
  const k = nomePlanilha(nome2);
  const atual = (await filtrosParaTela(db, agora)).find((p) => p.chave === k);
  if (!atual) throw new ErroFiltro(`Planilha "${nome2}" não está entre as escolhidas (ou ainda sem leitura do ProStake).`);
  const ids = new Set(atual.casas.map((c) => c.id));
  if (Object.keys(mud.casas ?? {}).some((id) => !ids.has(id))) throw new ErroFiltro("Casa que não está ligada a esta planilha.");
  const f = await mudarFiltros(db, (f3) => {
    const s2 = f3.planilhas[k] ?? { desde: atual.desde, casas: {} };
    if (mud.desde) s2.desde = mud.desde;
    s2.casas = s2.casas ?? {};
    for (const [id, c] of Object.entries(mud.casas ?? {})) s2.casas[id] = { ...s2.casas[id], ...c };
    f3.planilhas[k] = { desde: s2.desde, casas: s2.casas };
  });
  return f.planilhas[k];
}
var ErroFiltro = class extends Error {
};
async function marcarOutraConta(db, id, outra, agora = /* @__PURE__ */ new Date()) {
  const ultima2 = await db.prostakeLeitura.findFirst({ orderBy: { lidaEm: "desc" }, select: { relatorio: true } });
  const rel = ultima2?.relatorio ?? {};
  const item = (rel.planilhas ?? []).flatMap((p) => [...p.itens ?? [], ...p.informativos ?? []]).find((i) => i.pxId === id && (i.tipo === "SO_NA_PLANILHA" || i.tipo === "OUTRA_CONTA" || i.tipo === "SEM_RESULTADO_NA_CASA"));
  if (!item) throw new ErroFiltro('Essa aposta não está entre as "só na planilha" da última conferência.');
  await mudarFiltros(db, (f) => {
    if (outra) f.outrasContas[id] = { em: agora.toISOString(), texto: item.texto.replace(/ — de outra conta.*$/, "").slice(0, 300) };
    else delete f.outrasContas[id];
  });
  return item.texto;
}
init_define_process_env();
init_define_process_env();
var CASA_MANUAL = { phantom: /phantom/i, p2p: /^p2p\b/i };
var NOME_MANUAL = { phantom: "Phantom", p2p: "P2P" };
async function casasManuais(db) {
  const casas = await db.casa.findMany({ where: { arquivada: false }, select: { id: true, nome: true, moeda: true, saldoAtual: true, ultimaAtualizacao: true, ultimaLeituraSaldoEm: true }, orderBy: { nome: "asc" } });
  const achar = (chave) => {
    const c = casas.filter((x) => CASA_MANUAL[chave].test(x.nome));
    if (c.length === 1) return { casa: c[0] };
    return { casa: null, problema: c.length ? `${c.length} casas ativas com esse nome (${c.map((x) => x.nome).join(", ")}), arquive as outras` : "não achei a casa na extensão" };
  };
  return { phantom: achar("phantom"), p2p: achar("p2p") };
}
async function lerManuais(db, agora = /* @__PURE__ */ new Date()) {
  const hoje = diaBrasilia(agora);
  const [config, c] = await Promise.all([db.configuracao.findUnique({ where: { id: "singleton" } }), casasManuais(db)]);
  const out = [{ chave: "banco", nome: "Banco", moeda: "BRL", valor: Number(config?.saldoBanco ?? 0), atualizadoHoje: !!config && diaBrasilia(config.bancoAtualizadoEm ?? config.atualizadoEm) === hoje }];
  for (const chave of ["phantom", "p2p"]) {
    const { casa: x, problema } = c[chave];
    if (chave === "p2p" && x?.ultimaLeituraSaldoEm && agora.getTime() - x.ultimaLeituraSaldoEm.getTime() < 48 * 36e5) continue;
    if (x) out.push({ chave, nome: x.nome, moeda: x.moeda, valor: Number(x.saldoAtual), atualizadoHoje: !!x.ultimaAtualizacao && diaBrasilia(x.ultimaAtualizacao) === hoje, casaId: x.id });
    else if (problema !== "não achei a casa na extensão") out.push({ chave, nome: NOME_MANUAL[chave], moeda: "USD", valor: 0, atualizadoHoje: false, problema });
  }
  return out;
}
var ErroManual = class extends Error {
};
async function gravarManuais(db, respostasBrutas, agora = /* @__PURE__ */ new Date(), usuarioId, iguais = []) {
  const respostas = Object.fromEntries(Object.entries(respostasBrutas).filter(([, v]) => v !== void 0));
  for (const [k, v] of Object.entries(respostas)) if (!(typeof v === "number" && Number.isFinite(v) && v >= 0)) throw new ErroManual(`Valor inválido para ${k}.`);
  const c = await casasManuais(db);
  const pedidas = /* @__PURE__ */ new Set([...Object.keys(respostas), ...iguais]);
  for (const chave of ["phantom", "p2p"]) if (pedidas.has(chave) && !c[chave].casa) throw new ErroManual(`${NOME_MANUAL[chave]}: ${c[chave].problema}.`);
  await db.$transaction(async (tx) => {
    if (respostas.banco != null || iguais.includes("banco")) {
      if (respostas.banco != null) {
        const v = arred(respostas.banco);
        await tx.configuracao.upsert({ where: { id: "singleton" }, update: { saldoBanco: v, bancoAtualizadoEm: agora }, create: { id: "singleton", saldoBanco: v, bancoAtualizadoEm: agora } });
      } else await tx.configuracao.upsert({ where: { id: "singleton" }, update: { saldoBanco: { increment: 0 }, bancoAtualizadoEm: agora }, create: { id: "singleton", bancoAtualizadoEm: agora } });
    }
    for (const chave of ["phantom", "p2p"]) {
      const casa = c[chave].casa;
      if (!casa || !pedidas.has(chave)) continue;
      await tx.$queryRaw`SELECT id FROM "Casa" WHERE id = ${casa.id} FOR UPDATE`;
      const anterior = Number((await tx.casa.findUniqueOrThrow({ where: { id: casa.id }, select: { saldoAtual: true } })).saldoAtual);
      const v = respostas[chave];
      if (v == null) {
        await tx.casa.update({ where: { id: casa.id }, data: { ultimaAtualizacao: agora } });
        continue;
      }
      const novo = arred(v);
      await tx.casa.update({ where: { id: casa.id }, data: { saldoAtual: novo, ultimaAtualizacao: agora } });
      if (novo !== anterior) await tx.historico.create({ data: { casaId: casa.id, valorAnterior: anterior, valorNovo: novo, diferenca: arred(novo - anterior), tipo: "ATUALIZACAO_PERGUNTA", observacao: "Pergunta do Atualizar saldo (extensão)", usuarioId: usuarioId ?? null } });
    }
  });
  return lerManuais(db, agora);
}
async function naoAtualizadosHoje(db, agora = /* @__PURE__ */ new Date()) {
  return (await lerManuais(db, agora)).filter((m) => !m.atualizadoHoje).map((m) => m.problema ? `${m.nome} (${m.problema})` : m.nome);
}
init_define_process_env();
var MARGEM = 50;
function restaDaSobra(p) {
  const bate = (r) => Math.abs(soma([p.d, -r])) <= MARGEM + 1e-9;
  const r0 = p.anterior ?? p.inicial;
  if (p.quedaTotal != null) for (const saiu of p.saiuDoBanco) {
    if (Math.abs(saiu) < 1 || saiu > 0 !== r0 > 0 || Math.abs(soma([p.quedaTotal, -saiu])) > 5) continue;
    const alvo = soma([r0, -saiu]);
    const r = r0 > 0 ? Math.max(0, alvo) : Math.min(0, alvo);
    if (bate(r)) return r;
  }
  if (bate(r0)) return r0;
  for (const saiu of p.saiuDoBanco) {
    const alvo = soma([r0, -saiu]);
    const r = r0 >= 0 ? Math.min(r0, Math.max(0, alvo)) : Math.max(r0, Math.min(0, alvo));
    if (r !== r0 && bate(r)) return arred(r);
  }
  if (p.quedaTotal != null && Math.abs(r0) >= 1) for (const saiu of p.saiuDoBanco) {
    const tol = Math.max(10, Math.abs(r0) * 0.05);
    if (Math.abs(r0) < 20 || saiu > 0 !== r0 > 0 || Math.abs(soma([saiu, -r0])) > tol) continue;
    if (r0 > 0 ? p.quedaTotal >= saiu - tol : p.quedaTotal <= saiu + tol) return 0;
  }
  if (p.livre) {
    for (const r of [soma([r0, -(p.trocaDaBase ?? 0)]), p.inicial, 0]) if (bate(r)) return r;
  }
  return r0;
}
function esperadoNaVirada(p) {
  const antes = soma([p.real, -p.semExplicacao, p.tardio, p.dolar]);
  const saiu = [0, ...p.quedas].reduce((m, q) => Math.abs(soma([p.total, -antes, q])) < Math.abs(soma([p.total, -antes, m])) - 1e-9 ? q : m);
  const esperado = soma([antes, -saiu]);
  const diferenca = soma([p.total, -esperado]);
  return { esperado, diferenca, saiu, bloqueada: Math.abs(diferenca) > MARGEM + 1e-9 };
}
var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
var nomeSobraMes = (mesAnterior2, v) => `${v < 0 ? "falta" : "sobra"} de ${MESES[Number(mesAnterior2.slice(5, 7)) - 1]}`;
var DO_FECHAMENTO = /^(Sobra|Falta) do fechamento/i;
init_define_process_env();
var ultimaFoto = (db, onde) => db.snapshot.findFirst({ where: { tipo: TIPO_FECHAMENTO, data: onde }, orderBy: { data: "desc" }, select: { data: true, patrimonioTotal: true, cotacao: true } });
async function aberturaDoMes(db, mes) {
  const [reg, ant] = await Promise.all([db.mesBanca.findUnique({ where: { mes } }), db.mesBanca.findUnique({ where: { mes: mesAnterior(mes) } })]);
  const abertura = reg?.resultado?.abertura;
  if (abertura) return { total: abertura.total, abertura };
  const r = ant?.resultado;
  if (!ant?.fechadoEm) return null;
  if (r?.automatico) return { total: r.patrimonioFinal ?? 0, abrir: true };
  if (typeof r?.patrimonioFinal === "number") return { total: soma([r.patrimonioFinal, r.retiradaEm ? 0 : -(r.retirada ?? 0)]) };
  const f = r?.fotoFinalEm ? await ultimaFoto(db, { equals: new Date(r.fotoFinalEm) }) : null;
  return f ? { total: Number(f.patrimonioTotal) } : null;
}
async function inicioDasConversoes(db, mes) {
  const [reg, ant] = await Promise.all([db.mesBanca.findUnique({ where: { mes }, select: { resultado: true } }), db.mesBanca.findUnique({ where: { mes: mesAnterior(mes) }, select: { resultado: true } })]);
  const ab = reg?.resultado?.abertura;
  return ab ? { fotoFinalEm: ab.em } : ant?.resultado;
}
async function ultimaSobra(db, mes, soBatida = true) {
  const bateu = soBatida ? Prisma.sql`AND relatorio->'dinheiro'->>'status' = 'BATEU'` : Prisma.empty;
  const [l] = await db.$queryRaw`SELECT relatorio->'dinheiro' AS d FROM "ProstakeLeitura" WHERE relatorio->'dinheiro'->>'mes' = ${mes} AND relatorio->'dinheiro'->'sobraMes' IS NOT NULL ${bateu} ORDER BY "lidaEm" DESC LIMIT 1`;
  return l?.d?.sobraMes ?? null;
}
async function sobraAgora(db, mes, base2) {
  const a = await aberturaDoMes(db, mes);
  if (!a) return 0;
  return (await ultimaSobra(db, mes))?.resta ?? soma([a.total, -base2]);
}
async function virarMes(db, mes, agora) {
  if (mes !== mesBrasilia(agora)) return false;
  const ant = mesAnterior(mes);
  const reg = await db.mesBanca.findUnique({ where: { mes: ant } });
  if (reg?.fechadoEm || reg?.retirada != null) return false;
  const foto = await ultimaFoto(db, { gte: inicioDoMes(ant), lt: inicioDoMes(mes) });
  if (!foto) return false;
  const base2 = await baseDoMes(db, ant);
  const [externos, resta, planilha, novo, fixa] = await Promise.all([somaExternos(db, inicioDoMes(ant), inicioDoMes(mes)), sobraAgora(db, ant, base2?.base ?? 0), planilhaDoMes(db, ant), baseDoMes(db, mes), baseFixa(db)]);
  const total = Number(foto.patrimonioTotal);
  const resultado = { ...reg?.resultado ?? {}, automatico: true, patrimonioFinal: total, cotacaoFinal: foto.cotacao == null ? null : Number(foto.cotacao), base: base2?.base ?? null, lucroTotal: base2 ? soma([total, -base2.base, -externos, -resta]) : null, externos, planilha };
  await db.$transaction([db.mesBanca.upsert({ where: { mes: ant }, create: { mes: ant, fechadoEm: agora, resultado }, update: { fechadoEm: agora, resultado } }), db.mesBanca.upsert({ where: { mes }, create: { mes, base: fixa, cotacaoBase: novo?.cotacaoBase ?? null, usdNaBase: novo?.usdNaBase ?? 0 }, update: {} })]);
  await filtrosNoMesNovo(db, mes, agora);
  return true;
}
async function gravarAbertura(db, mes, abertura, cotacaoBase, usdNaBase) {
  await db.mesBanca.updateMany({ where: { mes, resultado: { equals: Prisma.DbNull } }, data: { resultado: { abertura }, cotacaoBase, usdNaBase } });
}
var daPlanilha = (l) => {
  const moeda = new Map(l.escolhidas.map((p) => [p.id, p.moeda]));
  return l.apostas.filter((a) => moeda.has(a.planilhaId)).map((a) => ({ ...a, moeda: moeda.get(a.planilhaId) }));
};
var pendentesAntes = (l, mes) => daPlanilha(l).filter((a) => a.resultado === "PENDENTE" && Date.parse(a.data) < inicioDoMes(mes).getTime()).map((a) => a.id);
var pendentesAgora = (l) => daPlanilha(l).filter((a) => a.resultado === "PENDENTE").map((a) => a.id);
function lucroDepoisDe(l, p) {
  const ini = inicioDoMes(p.mes).getTime();
  const em = Date.parse(p.em);
  const ids = new Set(p.pendentes);
  let s2 = 0;
  for (const a of daPlanilha(l)) {
    if (!(Date.parse(a.data) < ini)) continue;
    const par = p.pares.get(a.id);
    const nova = !!p.novas && Date.parse(a.criadaEm) > em;
    let lucro = null;
    if (par && (par.registradaEm <= em || par.feitaEm > em)) {
      if (par.resultadoEm != null && par.lucro != null && (par.resultadoEm > em || nova && !!p.semExplicacao && a.resultado !== "PENDENTE")) lucro = par.lucro;
    } else if ((ids.has(a.id) || nova) && a.resultado !== "PENDENTE") lucro = a.lucro;
    if (lucro != null) s2 += a.moeda === "USD" ? lucro * (p.cotacao ?? 0) : lucro;
  }
  return arred(s2);
}
async function ultimaCompleta(db, mes) {
  const [l] = await db.$queryRaw`SELECT "lidaEm", relatorio->'dinheiro' AS d FROM "ProstakeLeitura" WHERE relatorio->'dinheiro'->>'mes' = ${mes} AND relatorio->'dinheiro'->'lucroPlanilha' IS NOT NULL AND relatorio->'dinheiro'->'naoLidas' IS NULL ORDER BY "lidaEm" DESC LIMIT 1`;
  if (!l) return null;
  return { ...l.d, marca: l.d.marca ?? { em: l.lidaEm.toISOString(), banco: l.d.partes?.find((p) => p.nome === "Banco")?.valor ?? 0, usd: 0, cotacao: null, pendentes: [] } };
}
async function viradaAnterior(db, mes) {
  const [l] = await db.$queryRaw`SELECT relatorio->'dinheiro'->'virada' AS v FROM "ProstakeLeitura" WHERE relatorio->'dinheiro'->>'mes' = ${mes} AND relatorio->'dinheiro'->'virada'->>'completa' = 'true' ORDER BY "lidaEm" DESC LIMIT 1`;
  return l?.v ?? null;
}
async function avisosDaFoto(db, mes) {
  const f = await db.snapshot.findFirst({ where: { tipo: TIPO_FECHAMENTO, data: { gte: inicioDoMes(mes) } }, orderBy: { data: "desc" }, select: { casas: { select: { nome: true, moeda: true, statusFechamento: true, diferenca: true } } } });
  return (f?.casas ?? []).flatMap((c) => {
    if (c.statusFechamento === "NAO_CONFERIDA") return [`${c.nome}: casa não lida`];
    if (c.statusFechamento !== "DIFERENCA") return [];
    const v = Number(c.diferenca ?? 0);
    return [`${c.nome}: diferença de ${c.moeda === "USD" ? "US$" : "R$"} ${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2).replace(".", ",")}`];
  });
}
async function confirmarAbertura(db, sobra, agora = /* @__PURE__ */ new Date()) {
  const mes = mesBrasilia(agora);
  const l = await db.prostakeLeitura.findFirst({ where: { relatorio: { path: ["dinheiro", "mes"], equals: mes } }, orderBy: { lidaEm: "desc" }, select: { relatorio: true } });
  const v = l?.relatorio?.dinheiro?.virada;
  if (!v || v.mes !== mes) return "Não há virada do mês para confirmar.";
  if (!v.completa) return "Leitura incompleta: rode o Atualizar tudo antes de confirmar.";
  if (Math.abs(v.sobra - sobra) > 0.01) return "O valor mudou desde que você viu. Abra de novo e confira.";
  await gravarAbertura(db, mes, { total: v.total, em: v.em, pendentes: v.pendentes }, v.cotacao, v.usd);
  return null;
}
async function quedasDoBanco(db, ref, banco) {
  const em = new Date(ref.em);
  const pura = soma([ref.banco, -banco]);
  const [movs, manuais] = await Promise.all([db.movimentacao.findMany({ where: { atualizaBanco: true, OR: [{ tipo: "DEPOSITO", data: { gt: em } }, { tipo: "SAQUE", statusSaque: "RECEBIDO", recebidoEm: { gt: em } }] }, select: { tipo: true, valor: true, cotacao: true, valorRecebidoBrl: true, casa: { select: { moeda: true } } } }), db.historico.findMany({ where: { criadoEm: { gt: em }, tipo: { not: "MOVIMENTACAO" }, casa: { leitor: null, moeda: "BRL" } }, select: { diferenca: true } })]);
  const fluxo = movs.map((m) => {
    const v = m.tipo === "SAQUE" && m.valorRecebidoBrl != null ? Number(m.valorRecebidoBrl) : Number(m.valor) * (m.casa.moeda === "BRL" ? 1 : Number(m.cotacao ?? 0));
    return m.tipo === "DEPOSITO" ? -v : v;
  });
  return [soma([pura, ...fluxo, ...manuais.map((h) => -Number(h.diferenca))]), pura];
}
async function trocarBancaBase(db, valor2, agora = /* @__PURE__ */ new Date()) {
  const v = arred(valor2);
  await db.$transaction([db.configuracao.upsert({ where: { id: "singleton" }, update: { baseFixa: v }, create: { id: "singleton", baseFixa: v } }), db.mesBanca.updateMany({ where: { mes: mesBrasilia(agora), base: { not: null } }, data: { base: v } })]);
}
var planilhasEscolhidas = (db) => planilhasConferir(db);
async function conferirLeituraProstake(db, respostas, agora = /* @__PURE__ */ new Date(), cotacao = null, refazer2, pontoForcado, naoLidas = []) {
  const leitura = lerRedeProstake(respostas, await planilhasConferir(db), await planilhasPlanilhar(db));
  const planilhaVelha = !!refazer2 && refazer2.lidaEm < inicioDoMes(mesBrasilia(agora));
  if (!pontoForcado && !planilhaVelha) await virarMes(db, mesBrasilia(agora), agora);
  const [casasDb, apostasDb, salvos, retidos] = await Promise.all([db.casa.findMany({ where: { arquivada: false }, select: { id: true, nome: true, moeda: true, planilhaProstake: true, leitor: true, status: true } }), db.movimentacao.findMany({ where: { tipo: "APOSTA", casa: { arquivada: false } }, select: { id: true, idExterno: true, casaId: true, descricao: true, valor: true, odd: true, freebet: true, data: true, criadoEm: true, fechadaSemResultadoEm: true, resultadoDe: { select: { resultado: true, valor: true, criadoEm: true } } } }), lerFiltros(db), lerRetidos(db)]);
  const casas = casasDb.filter((c) => !ehOutros(c.nome)).map((c) => ({ id: c.id, nome: c.nome, moeda: c.moeda, planilha: c.planilhaProstake, dataEhJogo: c.leitor === "stake", ...c.leitor === "oddsturbo" ? { semJogo: true } : {}, ...ehRestrita(c, retidos) ? { restrita: true } : {} }));
  const apostas = apostasDb.map((a) => ({ id: a.id, idExterno: a.idExterno, casaId: a.casaId, descricao: (a.descricao ?? "").replace(/^Colar página — /, ""), valor: Number(a.valor), odd: a.odd == null ? null : Number(a.odd), freebet: a.freebet, data: a.data, resultado: a.resultadoDe?.resultado ?? null, retorno: a.resultadoDe ? Number(a.resultadoDe.valor) : null, ...a.fechadaSemResultadoEm && !a.resultadoDe ? { foraDoEmJogo: true } : {} }));
  const mes = mesBrasilia(agora);
  const { filtro: filtro2, novas } = filtroEfetivo(salvos, leitura.escolhidas.map((p) => ({ nome: p.nome, reset: resetDe(leitura, p.id) })), agora);
  const ponto = pontoForcado ?? await pontoDePartida(db, mes);
  const doApp = new Map(apostasDb.map((a) => [a.id, a]));
  const pares = /* @__PURE__ */ new Map();
  const conf = conferirProstake(leitura, casas, apostas, mes, filtro2, agora.getTime(), ponto ? Date.parse(ponto.data) : void 0, new Set(Object.keys(salvos.outrasContas)), (px, ap, lucro) => {
    const moeda = leitura.escolhidas.find((p) => p.id === px.planilhaId)?.moeda;
    if (casasDb.find((c) => c.id === ap.casaId)?.moeda !== moeda) return;
    const a = doApp.get(ap.id);
    pares.set(px.id, { feitaEm: a.data.getTime(), registradaEm: a.criadoEm.getTime(), resultadoEm: a.resultadoDe?.criadoEm.getTime() ?? null, lucro });
  });
  for (const p of leitura.escolhidas) {
    const f = filtro2[nomePlanilha(p.nome)];
    if (!p.apostasAnteriores || !f) continue;
    const desdeMin = Math.min(f.desde, ...Object.values(f.casas ?? {}).filter((c) => c.incluida !== false && c.desde != null).map((c) => c.desde));
    const datas = leitura.apostas.filter((x) => x.planilhaId === p.id && !x.ajuste).map((x) => Date.parse(x.data)).filter(Number.isFinite);
    const maisAntiga = datas.length ? Math.min(...datas) : Infinity;
    if (desdeMin - 10 * 24 * 36e5 < maisAntiga) conf.avisos.push(`${p.nome}: a última leitura só tem as apostas uma a uma desde ${Number.isFinite(maisAntiga) ? diaBr(maisAntiga) : "—"} (as anteriores vieram só somadas): para conferir antes disso, rode o Atualizar tudo com a extensão 1.6.5 ou mais nova.`);
  }
  const relatorio = { ...conf, dinheiro: await dinheiroDoMes(db, mes, cotacao, ponto, conf, pontoForcado ? null : { leitura, pares, agora, completa: !naoLidas.length && !planilhaVelha, planilhaVelha, naoLidas, gravar: !refazer2 }) };
  const naoAtualizados = await naoAtualizadosHoje(db, agora);
  if (naoAtualizados.length) Object.assign(relatorio.dinheiro, { naoAtualizados });
  if (naoLidas.length && "semExplicacao" in relatorio.dinheiro) relatorio.dinheiro.naoLidas = naoLidas;
  const rel = naoLidas.length ? { ...relatorio, naoLidas } : relatorio;
  const lidaEm = refazer2?.lidaEm ?? agora;
  const pontos = Object.fromEntries(conf.planilhas.filter((p) => p.bateu && !p.comecaEm && p.casas.length && p.comparacao.app.total + p.comparacao.planilha.total > 0).map((p) => [nomePlanilha(p.planilha.nome), lidaEm.toISOString()]));
  if (Object.keys(novas).length || Object.keys(pontos).length) await mudarFiltros(db, (f) => {
    for (const [k, v] of Object.entries(novas)) if (!f.planilhas[k]?.desde) f.planilhas[k] = v;
    for (const [k, v] of Object.entries(pontos)) if (!(f.pontoConferido[k] >= v)) f.pontoConferido[k] = v;
  });
  const relJson = JSON.parse(JSON.stringify(rel));
  const salvo = refazer2 ? await db.prostakeLeitura.update({ where: { id: refazer2.id }, data: { relatorio: relJson }, select: { id: true, lidaEm: true } }) : await db.$transaction(async (tx) => {
    await tx.prostakeLeitura.updateMany({ where: { respostas: { not: Prisma.AnyNull } }, data: { respostas: Prisma.DbNull } });
    return tx.prostakeLeitura.create({ data: { lidaEm: agora, planilhas: leitura.planilhas.map((p) => ({ nome: p.nome, moeda: p.moeda })), relatorio: relJson, respostas: JSON.parse(JSON.stringify(respostas)) }, select: { id: true, lidaEm: true } });
  });
  return { ...salvo, planilhasDisponiveis: leitura.planilhas.map((p) => p.nome), relatorio: rel };
}
function resetDe(leitura, planilhaId) {
  const aj = leitura.apostas.filter((x) => x.planilhaId === planilhaId && x.ajuste).map((x) => x.criadaEm);
  return aj.length ? aj.reduce((m, x) => Date.parse(x) > Date.parse(m) ? x : m) : null;
}
async function refazerConferencia(db, agora = /* @__PURE__ */ new Date(), cotacao = null) {
  const l = await db.prostakeLeitura.findFirst({ where: { respostas: { not: Prisma.AnyNull } }, orderBy: { lidaEm: "desc" }, select: { id: true, lidaEm: true, respostas: true, relatorio: true } });
  if (!l || !Array.isArray(l.respostas)) return null;
  return conferirLeituraProstake(db, l.respostas, agora, cotacao, { id: l.id, lidaEm: l.lidaEm }, void 0, l.relatorio?.naoLidas ?? []);
}
function mesclarLinhasProstake(respostas, linhas) {
  const porId = new Map(linhas.map((l) => [l.id, l]));
  const usadas = /* @__PURE__ */ new Set();
  let trocadas = 0;
  const out = respostas.map((r) => {
    if (r.operacao !== "prostake:apostas" || !Array.isArray(r.corpo)) return r;
    return { ...r, corpo: r.corpo.map((x) => {
      const n2 = typeof x?.id === "string" ? porId.get(x.id) : void 0;
      if (!n2) return x;
      if (!usadas.has(n2.id)) trocadas++;
      usadas.add(n2.id);
      return n2;
    }) };
  });
  const faltam = linhas.filter((l) => !usadas.has(l.id));
  const i = out.findIndex((r) => r.operacao === "prostake:apostas" && Array.isArray(r.corpo));
  if (faltam.length) {
    if (i >= 0) out[i] = { ...out[i], corpo: [...out[i].corpo, ...faltam] };
    else out.push({ operacao: "prostake:apostas", corpo: faltam });
  }
  return { respostas: out, trocadas, novas: faltam.length };
}
async function refazerDepoisDoGravar(db, respostasLidas, conferencia, agora, obterCotacao2) {
  try {
    const ids = new Set((conferencia ?? []).filter((c) => c.ok && typeof c.linhaId === "string").map((c) => c.linhaId));
    if (!ids.size || !respostasLidas) return false;
    const linhas = respostasLidas.filter((r) => r.operacao === "prostake:apostas" && Array.isArray(r.corpo)).flatMap((r) => r.corpo).filter((x) => typeof x?.id === "string" && ids.has(x.id));
    if (!linhas.length) return false;
    const l = await db.prostakeLeitura.findFirst({ where: { respostas: { not: Prisma.AnyNull } }, orderBy: { lidaEm: "desc" }, select: { id: true, respostas: true } });
    if (!l || !Array.isArray(l.respostas)) return false;
    const cotacao = await obterCotacao2();
    const m = mesclarLinhasProstake(l.respostas, linhas);
    const n2 = await db.prostakeLeitura.updateMany({ where: { id: l.id, respostas: { not: Prisma.AnyNull } }, data: { respostas: JSON.parse(JSON.stringify(m.respostas)) } });
    if (!n2.count) return false;
    return !!await refazerConferencia(db, agora, cotacao);
  } catch (e) {
    console.error("Conferência não refeita depois do Gravar:", e);
    return false;
  }
}
async function gravarRetidoERefazer(db, casaId, valor2, agora, obterCotacao2) {
  const retidos = await gravarRetido(db, casaId, valor2, agora);
  try {
    const cotacao = await obterCotacao2();
    await refazerConferencia(db, agora, cotacao);
  } catch (e) {
    console.error("Conferência não refeita depois de gravar o saldo retido:", e);
  }
  return retidos;
}
async function pontoDePartida(db, mes) {
  const b = await baseDoMes(db, mes);
  if (!b) return null;
  return { valor: b.base, data: (b.fotoEm ?? inicioDoMes(mes)).toISOString(), origem: b.origem, cotacao: b.cotacaoBase, usd: b.usdNaBase };
}
function partesDoDinheiro(metricas, config, cotacao) {
  const total = globais(metricas, config, cotacao).patrimonioTotal;
  const TERCEIROS2 = "Dinheiro com terceiros";
  const zero = { saldoBanco: 0, apostasPendentes: 0, saquesEmTransito: 0 };
  const vivas = metricas.filter((c) => !ehBloqueada(c));
  const terceiros = globais(vivas.filter((c) => ehOutros(c.nome)), zero, cotacao).patrimonioTotal;
  const lugar = (c) => /p2p/i.test(c.nome) ? 0 : /phantom/i.test(c.nome) ? 1 : 2;
  const partes = [];
  for (const c of vivas.filter((x) => !ehOutros(x.nome)).sort((a, b) => lugar(a) - lugar(b))) {
    const brl = (v) => emBrl(v, c.moeda, cotacao);
    const saldo = brl(c.saldoAtual), aberto = brl(c.metricas.pendentes);
    if (saldo == null || aberto == null) throw new CotacaoIndisponivel();
    if (saldo !== 0) partes.push({ nome: saldo < 0 ? `${c.nome} (saldo negativo, impossível: leia de novo)` : c.nome, valor: saldo });
    if (aberto !== 0) partes.push({ nome: `${c.nome} — apostas em aberto`, valor: aberto });
  }
  if (terceiros) partes.push({ nome: TERCEIROS2, valor: terceiros });
  const retido = globais([], { ...zero, retidos: config?.retidos }, cotacao).retido;
  if (retido) partes.push({ nome: "Saldo retido", valor: retido });
  partes.unshift({ nome: "Banco", valor: arred(total - partes.reduce((s2, p) => s2 + p.valor, 0)) });
  return partes;
}
async function dinheiroDoMes(db, mes, cotacao, ponto, conf, sobra) {
  const desde = ponto ? new Date(ponto.data) : inicioDoMes(mes);
  const [metricas, config, movsCambio, externos, mesBanca, inicioConv] = await Promise.all([casasComMetricas(db, cotacao), configComReservado(db), db.movimentacao.findMany({ where: { tipo: { in: ["SALDO_INICIAL", "DEPOSITO", "SAQUE", "TRANSF_SAIDA", "TRANSF_ENTRADA"] }, data: { gte: desde } }, select: { tipo: true, casaId: true, valor: true, data: true, cotacao: true, atualizaBanco: true, statusSaque: true, valorRecebidoBrl: true, recebidoEm: true, transferenciaId: true } }), externosSeparados(db, desde, inicioDoMes(mesSeguinte(mes))), db.mesBanca.findUnique({ where: { mes }, select: { retirada: true } }), inicioDasConversoes(db, mes)]);
  let partes;
  try {
    partes = partesDoDinheiro(metricas, config, cotacao);
  } catch {
    return { status: "SEM_COTACAO", mes, motivo: "sem a cotação do dólar agora", real: 0, partes: [] };
  }
  const moedaDe = new Map(metricas.map((c) => [c.id, c.moeda]));
  const n2 = (v) => v == null ? null : Number(v);
  const { eventos } = eventosDoCambio(conversoesDepoisDaBase(movsCambio, inicioConv).map((m) => ({ ...m, valor: Number(m.valor), cotacao: n2(m.cotacao), valorRecebidoBrl: n2(m.valorRecebidoBrl) })), moedaDe, { soConversoes: true, casasConversao: casasDeConversao(metricas) });
  const desdeMs = desde.getTime();
  const itensDinheiro = (p) => [...p.itens, ...p.informativos.filter((i) => (i.tipo === "CASA_RESTRITA" || i.tipo === "LANCADA_A_MAO") && i.tipoOriginal).map((i) => ({ ...i, tipo: i.tipoOriginal, impacto: i.impactoDinheiro ?? 0 })), ...p.informativos.filter((i) => i.tipo === "OUTRA_CONTA" && i.semResultadoCasa).map((i) => ({ ...i, tipo: "SEM_RESULTADO_NA_CASA" }))];
  const abertas = conf.planilhas.flatMap((p) => itensDinheiro(p).filter((i) => i.aberta && Date.parse(i.data) >= desdeMs).map((i) => p.planilha.moeda === "USD" ? i.aberta * (cotacao ?? 0) : i.aberta));
  const semResultado = conf.planilhas.flatMap((p) => itensDinheiro(p).filter((i) => i.tipo === "SEM_RESULTADO_NA_CASA" && !i.foraDoEmJogo && Date.parse(i.data) >= desdeMs).map((i) => p.planilha.moeda === "USD" ? i.impacto * (cotacao ?? 0) : i.impacto));
  const faltaMarcar = conf.planilhas.flatMap((p) => itensDinheiro(p).filter((i) => i.tipo === "FALTA_MARCAR" && Date.parse(i.data) >= desdeMs).map((i) => p.planilha.moeda === "USD" ? i.impacto * (cotacao ?? 0) : i.impacto));
  const mesInteiro = desdeMs === inicioDoMes(mes).getTime();
  const bloqueios = casarBloqueioComPlanilha(conf.planilhas.map((p) => ({ moeda: p.planilha.moeda, itens: p.itens, informativos: p.informativos })), await bloqueiosDoPeriodo(db, metricas, desde, inicioDoMes(mesSeguinte(mes)), cotacao), cotacao);
  for (const p of conf.planilhas) somarBloqueioNoLucroDoApp(p);
  const entrada2 = { mes, pontoPartida: ponto, cotacao, planilhas: conf.planilhas.map((p) => ({ nome: p.planilha.nome, moeda: p.planilha.moeda, lucro: p.lucroTodasDesdePonto ?? p.lucroDesdePonto ?? p.lucroMesPlanilha, outrasCasas: p.outrasCasasDesdePonto ?? 0, ...mesInteiro ? { painel: p.painel.lucro } : {}, ajustes: (p.ajustesDesdePonto ?? []).map((a) => ({ data: a.data, valor: a.lucro })) })), partes, externos: externos.liquido, saidas: externos.saidas, retirada: n2(mesBanca?.retirada) ?? 0, cambio: eventos, taxasP2P: 0, naoClassificados: 0, apostasNaoLidas: -arred(abertas.reduce((s2, v) => s2 + v, 0)), semResultado: arred(semResultado.reduce((s2, v) => s2 + v, 0)), faltaMarcar: arred(faltaMarcar.reduce((s2, v) => s2 + v, 0)), bloqueios: bloqueios.map((b) => ({ texto: b.texto, valor: b.valor })) };
  const ab = sobra ? await aberturaDoMes(db, mes) : null;
  if (!sobra) return conferirDinheiro(entrada2);
  const banco = Number(config?.saldoBanco ?? 0);
  const usdHoje = arred(metricas.filter((c) => c.moeda === "USD" && !ehBloqueada(c)).reduce((s2, c) => s2 + c.totais.total, 0));
  const marca = { em: sobra.agora.toISOString(), banco, usd: usdHoje, cotacao, pendentes: pendentesAgora(sobra.leitura) };
  const comMarca = (c, virada2) => "semExplicacao" in c ? { ...c, marca, ...virada2 ? { virada: virada2 } : {} } : c;
  if (!ab || !ponto) return comMarca(conferirDinheiro(entrada2));
  let virada;
  if (ab.abrir && !sobra.planilhaVelha) {
    const lucroUsd = entrada2.planilhas.filter((p) => p.moeda === "USD").reduce((s2, p) => s2 + p.lucro + (p.ajustes ?? []).reduce((x, a) => x + a.valor, 0), 0);
    const novo = { ...ponto, cotacao, usd: arred(usdHoje - lucroUsd) };
    const c = conferirDinheiro({ ...entrada2, pontoPartida: novo, cambio: [] });
    if ("semExplicacao" in c) {
      const v = await montarVirada(db, { mes, c, base: ponto.valor, marca, usd: novo.usd, cotacao, leitura: sobra.leitura, pares: sobra.pares, naoLidas: sobra.naoLidas, bancoEm: config?.bancoAtualizadoEm ?? config?.atualizadoEm ?? null, conf });
      virada = v;
      if (v.completa) {
        ab.total = v.bloqueada ? v.esperado : v.total;
        Object.assign(entrada2, { pontoPartida: novo, cambio: [] });
        const serios = avisosSerios(v);
        const horas = (sobra.agora.getTime() - Date.parse(v.mostradaEm)) / 36e5;
        if (sobra.gravar && !v.bloqueada && !serios.length && horas >= (v.avisos.length ? 48 : 24)) {
          await gravarAbertura(db, mes, { total: v.total, em: v.em, pendentes: v.pendentes }, cotacao, novo.usd);
          virada = void 0;
        }
      }
    }
  }
  const c0 = conferirDinheiro(entrada2);
  if (!("semExplicacao" in c0)) return c0;
  const tardio = ab.abertura ? lucroDepoisDe(sobra.leitura, { ...ab.abertura, mes, cotacao, pares: sobra.pares }) : 0;
  const inicial = soma([ab.total, tardio, -ponto.valor]);
  const digitadoEm = config?.bancoAtualizadoEm;
  const ref = await ultimaSobra(db, mes);
  const tardioNovo = ref && ref.base === ponto.valor ? soma([inicial, -ref.inicial]) : 0;
  const anterior = ref ? soma([ref.resta, tardioNovo]) : null;
  const d = c0.semExplicacao;
  const resta = ab.abrir && sobra.completa ? inicial : restaDaSobra({ d, inicial, anterior, saiuDoBanco: ref && digitadoEm && digitadoEm > new Date(ref.em) ? await quedasDoBanco(db, ref, banco) : [], livre: !ref || ref.base !== ponto.valor, trocaDaBase: ref ? soma([ponto.valor, -ref.base]) : 0, quedaTotal: ref?.d != null && ref.base === ponto.valor ? soma([ref.d, tardioNovo, -d]) : null });
  return comMarca(conferirDinheiro({ ...entrada2, sobraMes: { mesAnterior: mesAnterior(mes), base: ponto.valor, inicial, resta, banco, em: sobra.agora.toISOString(), d } }), virada);
}
var AVISO_LEVE = /^(banco ainda não digitado|sem conferência completa) /;
var avisosSerios = (v) => v.avisos.filter((t) => !AVISO_LEVE.test(t));
var reais = (v) => `R$ ${v < 0 ? "−" : ""}${Math.abs(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
async function montarVirada(db, e) {
  const { c, mes } = e;
  const ant = mesAnterior(mes);
  const [nomeAnt, nomeMes] = [ant, mes].map((m) => MESES[Number(m.slice(5, 7)) - 1]);
  const total = soma([e.base, c.semExplicacao]);
  const [ref, vista, daFoto] = await Promise.all([ultimaCompleta(db, ant), viradaAnterior(db, mes), avisosDaFoto(db, mes)]);
  const outras = soma([c.real, -c.lucroPlanilha, -total]);
  const linhas = [...c.partes.map((p) => ({ texto: p.nome, valor: p.valor })), { texto: "Patrimônio agora", valor: c.real }, { texto: `− lucro de ${nomeMes} na planilha`, valor: arred(-c.lucroPlanilha) }, ...outras ? [{ texto: "− outros (de fora, apostas a acertar)", valor: arred(-outras) }] : [], { texto: "− banca base", valor: arred(-e.base) }];
  const avisos = e.naoLidas.map((n2) => `${n2}: casa não lida`);
  let x = null;
  const origem = [];
  if (ref) {
    const dolar = ref.marca.cotacao != null && e.cotacao != null ? arred(ref.marca.usd * (e.cotacao - ref.marca.cotacao)) : 0;
    const sem = ref.status === "DIFERENCA" ? ref.semExplicacao : 0;
    const tardio = lucroDepoisDe(e.leitura, { ...ref.marca, mes, cotacao: e.cotacao, pares: e.pares, novas: true, semExplicacao: sem });
    x = esperadoNaVirada({ total, real: ref.real, semExplicacao: sem, tardio, dolar, quedas: await quedasDoBanco(db, ref.marca, e.marca.banco) });
    const quando = new Date(ref.marca.em).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    origem.push({ texto: `Patrimônio na última conferência de ${nomeAnt} (${quando})`, valor: ref.real });
    if (sem) origem.push({ texto: `Sem explicação em ${nomeAnt}`, valor: arred(-sem) });
    if (tardio) origem.push({ texto: `Apostas de ${nomeAnt} que fecharam depois`, valor: tardio });
    if (dolar) origem.push({ texto: "Variação do dólar", valor: dolar });
    if (x.saiu) origem.push({ texto: x.saiu > 0 ? "Saiu do banco" : "Entrou no banco", valor: arred(-x.saiu) });
    if (x.bloqueada) avisos.push(`diferença real de ${reais(x.diferenca)}: o patrimônio devia ser ${reais(x.esperado)} e está ${reais(total)}`);
    if (sem) avisos.push(`${nomeAnt} terminou com ${reais(sem)} sem explicação`);
  } else avisos.push(`sem conferência completa de ${nomeAnt} para comparar`);
  if (!e.bancoEm || e.bancoEm < inicioDoMes(mes)) avisos.push(`banco ainda não digitado em ${nomeMes}`);
  for (const t of daFoto) if (!avisos.includes(t)) avisos.push(t);
  for (const p of e.conf.planilhas) if (p.casas.length && !p.comecaEm && Math.abs(p.lucroMes.naoExplicado) >= 0.01 && !p.bateu) avisos.push(`${p.planilha.nome}: lucro da extensão diferente da planilha`);
  const em = e.marca.em;
  return { mes, mesAnterior: ant, base: e.base, total, sobra: soma([total, -e.base]), em, linhas, origem, esperado: x?.esperado ?? null, diferenca: x?.diferenca ?? null, bloqueada: !!x?.bloqueada, completa: !e.naoLidas.length, avisos, mostradaEm: vista && !avisosSerios(vista).length && Math.abs(soma([vista.sobra, -total, e.base])) <= 50 ? vista.mostradaEm : em, cotacao: e.cotacao, usd: e.usd, pendentes: pendentesAntes(e.leitura, mes) };
}
async function ultimaLeituraProstake(db) {
  const l = await db.prostakeLeitura.findFirst({ orderBy: { lidaEm: "desc" }, select: { lidaEm: true, planilhas: true, relatorio: true } });
  return l ? { lidaEm: l.lidaEm, planilhas: l.planilhas, relatorio: l.relatorio } : null;
}
var n = (x) => x == null ? null : Number(x);
function conversoesDepoisDaBase(movs, fechamentoAnterior) {
  const f = typeof fechamentoAnterior?.fotoFinalEm === "string" ? new Date(fechamentoAnterior.fotoFinalEm) : null;
  return f ? movs.filter((m) => (m.recebidoEm ?? m.data) > f) : movs;
}
var SEL_CASAS = { select: { moeda: true, disponivel: true, emApostas: true, statusFechamento: true } };
async function fotos(db, onde, take) {
  return db.snapshot.findMany({ where: { tipo: TIPO_FECHAMENTO, data: onde }, orderBy: { data: "desc" }, take, include: { casas: SEL_CASAS } });
}
var usdDaFoto = (f) => soma(f.casas.filter((c) => c.moeda === "USD").map((c) => soma([Number(c.disponivel ?? 0), Number(c.emApostas ?? 0)])));
var paraBase = (f) => ({ data: f.data, patrimonioTotal: Number(f.patrimonioTotal), cotacao: n(f.cotacao), usd: usdDaFoto(f) });
var inicioDoMes = (mes) => /* @__PURE__ */ new Date(`${mes}-01T03:00:00.000Z`);
var BASE_FIXA = 1e4;
async function baseFixa(db) {
  const c = await db.configuracao.findUnique({ where: { id: "singleton" }, select: { baseFixa: true } });
  return c?.baseFixa != null ? Number(c.baseFixa) : BASE_FIXA;
}
async function somaExternos(db, desde, ate) {
  return (await externosSeparados(db, desde, ate)).liquido;
}
async function externosSeparados(db, desde, ate) {
  const todos = (await db.movimentoExterno.findMany({ where: { data: { gte: desde, ...ate ? { lt: ate } : {} } }, select: { valor: true, descricao: true } })).filter((x) => !DO_FECHAMENTO.test(x.descricao ?? ""));
  const somar = (f) => arred(todos.map((x) => Number(x.valor)).filter(f).reduce((s2, v) => s2 + v, 0));
  const entradas = somar((v) => v > 0);
  const saidas = arred(-somar((v) => v < 0));
  return { liquido: arred(entradas - saidas), entradas, saidas };
}
async function planilhaDoMes(db, mes) {
  const [l] = await db.$queryRaw`SELECT "lidaEm", relatorio->'dinheiro'->'paineis' AS p FROM "ProstakeLeitura" WHERE relatorio->>'mes' = ${mes} ORDER BY "lidaEm" DESC LIMIT 1`;
  if (!l || !Array.isArray(l.p)) return null;
  const paineis = l.p.filter((x) => typeof x?.nome === "string" && (x.moeda === "USD" || x.moeda === "BRL") && typeof x.painel === "number" && Number.isFinite(x.painel)).map((x) => ({ nome: x.nome, moeda: x.moeda, valor: arred(x.painel) }));
  return paineis.length ? { paineis, lidaEm: l.lidaEm.toISOString(), editada: false } : null;
}
async function baseDoMes(db, mes) {
  const reg = await db.mesBanca.findUnique({ where: { mes } });
  if (reg?.base != null) return { base: Number(reg.base), cotacaoBase: n(reg.cotacaoBase), usdNaBase: Number(reg.usdNaBase ?? 0), origem: reg.baseEditada ? "editada" : "fechamento", fotoEm: null };
  const ini = inicioDoMes(mes);
  const [ultimaAnterior] = await fotos(db, { lt: ini }, 1);
  const ref = ultimaAnterior ?? await db.snapshot.findFirst({ where: { tipo: TIPO_FECHAMENTO, data: { gte: ini } }, orderBy: { data: "asc" }, include: { casas: SEL_CASAS } });
  const b = ref ? paraBase(ref) : null;
  return { base: await baseFixa(db), cotacaoBase: b?.cotacao ?? null, usdNaBase: b?.usd ?? 0, origem: "fixa", fotoEm: null };
}
var JANELA_CONFERENCIA = 15 * 6e4;
init_define_process_env();
var num3 = (x, casas = 2) => x.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
var din2 = (x, moeda, casas = 2) => `${moeda === "USD" ? "US$" : "R$"} ${x < 0 ? "−" : ""}${num3(Math.abs(x), casas)}`;
var iso = (d) => typeof d === "string" ? d : d.toISOString();
function totalBate(foto, prostake, mesAgora2) {
  const d = prostake?.relatorio.dinheiro;
  if (!foto || !d || d.mes !== mesAgora2 || !(d.status === "BATEU" || d.status === "EXPLICADA") || d.naoLidas?.length) return false;
  return new Date(prostake.lidaEm).getTime() >= new Date(foto.data).getTime() - 15 * 6e4;
}
function linhaSaldos(foto, bateTotal) {
  const base2 = { chave: "saldos", titulo: "Saldos das casas = app", href: "/conferencia" };
  const conferidas = (foto?.casas ?? []).filter((c) => c.statusFechamento && c.statusFechamento !== "SEM_FOTO");
  if (!foto || !conferidas.length) return { ...base2, ok: false, texto: "ainda sem conferência (rode o Atualizar tudo)" };
  const bateram = conferidas.filter((c) => c.statusFechamento === "BATEU");
  const dif = conferidas.filter((c) => c.statusFechamento === "DIFERENCA");
  const nao = conferidas.filter((c) => c.statusFechamento === "NAO_CONFERIDA");
  if (!dif.length && !nao.length) return { ...base2, ok: true, texto: bateram.length === 1 ? "1 casa bate" : `${bateram.length} casas batem` };
  if (bateTotal && !nao.length) return { ...base2, ok: true, texto: `o total bate (${dif.map((c) => `${c.nome} ${din2(c.diferenca ?? 0, c.moeda)}`).join(", ")}: só mudou de lugar ou centavos)` };
  const partes = [...dif.map((c) => `${c.nome}: diferença ${din2(c.diferenca ?? 0, c.moeda)}`), ...nao.map((c) => `${c.nome}: não lida`)];
  return { ...base2, ok: false, texto: `${bateram.length} de ${conferidas.length} batem · ${partes.join(" · ")}` };
}
var deOutroMes = (mes, mesAgora2) => !!mes && mes !== mesAgora2;
var textoOutroMes = (mes) => `a última conferência é de ${mes.slice(5, 7)}/${mes.slice(0, 4)} (rode o Atualizar tudo)`;
var textoIncompleta = (casas) => `leitura incompleta (não lida: ${casas.join(", ")}), rode o Atualizar tudo de novo`;
function aFazer(p) {
  const m = (p.itens ?? []).filter((i) => i.tipo === "FALTA_MARCAR");
  if (!m.length) return "";
  return ` (${m.length === 1 ? "1 aposta já fechada está pendente" : `${m.length} apostas já fechadas estão pendentes`} na planilha: ${m.slice(0, 3).map((i) => i.jogo ?? "").filter(Boolean).join(", ")}. Clique em Corrigir)`;
}
function linhaLucro(prostake, mesAgora2) {
  const base2 = { chave: "lucro", titulo: "Lucro do mês: app = planilha ProStake", href: "/lucro" };
  if (prostake && deOutroMes(prostake.relatorio.mes, mesAgora2)) return { ...base2, ok: false, texto: textoOutroMes(prostake.relatorio.mes) };
  const pls = (prostake?.relatorio.planilhas ?? []).filter((p) => p.casas.length && !p.comecaEm);
  if (!prostake || !pls.length) return { ...base2, ok: false, texto: "ainda sem conferência com a planilha (rode o Atualizar tudo)" };
  const semRes = (p) => arred((p.itens ?? []).filter((i) => i.tipo === "SEM_RESULTADO_NA_CASA").reduce((s2, i) => s2 + (i.impacto ?? 0), 0));
  const resto = (p) => p.lucroMes.app - p.lucroMes.planilha - (p.lucroMes.arredondamento ?? 0) - (p.lucroMes.foraDaConta ?? 0);
  const igual = (p) => p.bateu || p.lucroMes != null && Math.abs(resto(p) - semRes(p)) < 0.015;
  const sobraPl = (p) => !igual(p) && p.lucroMes != null && resto(p) - semRes(p) >= 0.015;
  const okPl = (p) => igual(p) || sobraPl(p);
  const texto2 = pls.map((p) => {
    const a = din2(p.lucroMes.app, p.planilha.moeda);
    const painel = p.painel && Math.abs(p.painel.lucro - p.lucroMes.planilha) >= 0.01 ? ` (painel do ProStake no mês: ${num3(p.painel.lucro)}, conta também bônus e ajustes)` : "";
    const fora2 = p.lucroMes.foraDaConta ? ` (fora da conta: ${din2(p.lucroMes.foraDaConta, p.planilha.moeda)} de cash out/outra conta)` : "";
    const sr = semRes(p) && !p.bateu ? ` (${din2(Math.abs(semRes(p)), p.planilha.moeda)} de aposta que a extensão ainda não leu o resultado)` : "";
    if (sobraPl(p)) return `${p.planilha.nome} app ${a} × planilha ${num3(p.lucroMes.planilha)} ✓ (sobra ${din2(resto(p), p.planilha.moeda)} a mais, só informação)`;
    if (igual(p) && (fora2 || sr)) return `${p.planilha.nome} app ${a} × planilha ${num3(p.lucroMes.planilha)} ✓${fora2}${sr}`;
    return igual(p) ? `${p.planilha.nome} ${a} = ${num3(p.lucroMes.planilha)} ✓${painel}` : `${p.planilha.nome} app ${a} × planilha ${num3(p.lucroMes.planilha)} ⚠${aFazer(p)}`;
  }).join(" · ");
  const naoLidas = prostake.relatorio.naoLidas ?? [];
  if (naoLidas.length && !pls.every(okPl)) return { ...base2, ok: false, texto: textoIncompleta(naoLidas) };
  const itens = pls.filter((p) => !okPl(p)).map((p) => ({ nome: `ProStake ${p.planilha.nome}`, valor: `${din2(Math.abs(resto(p)), p.planilha.moeda)} de diferença` }));
  return { ...base2, ok: pls.every(okPl), texto: texto2, ...itens.length ? { itens } : {} };
}
function linhaDinheiro(prostake, mesAgora2) {
  const base2 = { chave: "dinheiro", titulo: "Dinheiro do mês: patrimônio explicado", href: "/lucro" };
  const d = prostake?.relatorio.dinheiro;
  if (!d) return { ...base2, ok: false, texto: "ainda sem conferência do dinheiro (rode o Atualizar tudo)" };
  if (deOutroMes(d.mes, mesAgora2)) return { ...base2, ok: false, texto: textoOutroMes(d.mes) };
  if (d.status === "SEM_BASE" || d.status === "SEM_COTACAO") return { ...base2, ok: false, texto: d.motivo };
  if (d.status === "DIFERENCA" && d.naoLidas?.length) return { ...base2, ok: false, texto: textoIncompleta(d.naoLidas) };
  if (d.status === "DIFERENCA") return { ...base2, ok: false, texto: `${din2(Math.abs(d.semExplicacao), "BRL")} sem explicação` };
  const sm = "lucroPlanilha" in d ? d.sobraMes : void 0;
  const conta = sm && "lucroPlanilha" in d ? `${num3(d.real - sm.resta)} × base ${num3(d.pontoPartida.valor)} + ${num3(d.lucroPlanilha)} da planilha${Math.abs(sm.resta) >= 1 ? ` (${nomeSobraMes(sm.mesAnterior, sm.resta)} ${din2(Math.abs(sm.resta), "BRL")} à parte)` : ""}, ` : "";
  const sobra = Math.abs(("sobra" in d ? d.sobra : 0) ?? 0);
  const info = "sobraInfo" in d ? d.sobraInfo : void 0;
  if (info) return { ...base2, ok: true, texto: `${conta}bate, sobra ${din2(info, "BRL")} a mais (só informação)` };
  return { ...base2, ok: true, texto: sobra < 5e-3 ? `${conta}bate, R$ 0 sem explicação` : `${conta}bate, ${din2(sobra, "BRL")} sem explicação (arredondamento e cotação)` };
}
function viradaQuadro(v) {
  return { titulo: `${v.sobra < 0 ? "Falta" : "Sobra"} de ${MESES[Number(v.mesAnterior.slice(5, 7)) - 1]}: ${din2(Math.abs(v.sobra), "BRL")}`, sobra: v.sobra, linhas: v.linhas, origem: v.origem, esperado: v.esperado, diferenca: v.diferenca, bloqueada: v.bloqueada, completa: v.completa, avisos: v.avisos };
}
function montarQuadro(e, agora = /* @__PURE__ */ new Date()) {
  const mesAgora2 = mesBrasilia(agora);
  const linhas = [linhaSaldos(e.foto, totalBate(e.foto, e.prostake, mesAgora2)), linhaLucro(e.prostake, mesAgora2), linhaDinheiro(e.prostake, mesAgora2)];
  const ruins = linhas.filter((l) => !l.ok).length;
  const datas = [e.foto?.data, e.prostake?.lidaEm].filter((d2) => d2 != null).map(iso).sort();
  const porCasa = {};
  for (const c of e.foto?.casas ?? []) porCasa[c.nome] = { status: c.statusFechamento, planilha: null };
  for (const p of e.prostake?.relatorio.planilhas ?? []) for (const n2 of p.casas) porCasa[n2] = { status: porCasa[n2]?.status ?? null, planilha: p.planilha.nome };
  const d = e.prostake?.relatorio.dinheiro;
  const s2 = d && "lucroPlanilha" in d ? d.sobraMes?.resta ?? 0 : 0;
  const atual = d && "lucroPlanilha" in d && d.mes === mesAgora2 ? d : null;
  const nomeSobra = atual?.sobraMes && Math.abs(s2) >= 1 ? nomeSobraMes(atual.sobraMes.mesAnterior, s2) : null;
  const principal = atual ? { valor: arred(atual.pontoPartida.valor + atual.lucroPlanilha), base: atual.pontoPartida.valor, lucro: atual.lucroPlanilha, mes: MESES[Number(mesAgora2.slice(5)) - 1], sobra: nomeSobra ? `${s2 < 0 ? "−" : "+"} ${din2(Math.abs(s2), "BRL")} de ${nomeSobra}${s2 < 0 ? "" : " ainda no banco"}` : null } : d && d.mes !== mesAgora2 && e.baseNova != null ? { valor: e.baseNova, base: e.baseNova, lucro: null, mes: MESES[Number(mesAgora2.slice(5)) - 1], sobra: null } : null;
  return { principal, virada: atual?.virada ? viradaQuadro(atual.virada) : null, conta: d && "lucroPlanilha" in d && d.mes === mesAgora2 ? { base: d.pontoPartida.valor, lucroPlanilha: d.lucroPlanilha, esperado: arred(d.esperado - s2), real: arred(d.real - s2), sobra: s2, nomeSobra } : null, porCasa, ok: ruins === 0, frase: ruins === 0 ? "Tudo bate com a planilha ✓" : ruins === 1 ? "1 coisa para ver" : `${ruins} coisas para ver`, conferidoEm: datas.length ? datas[0] : null, linhas };
}
async function carregarQuadro(db) {
  const [foto, prostake, baseNova] = await Promise.all([db.snapshot.findFirst({ where: { tipo: TIPO_FECHAMENTO }, orderBy: { data: "desc" }, select: { data: true, casas: { select: { nome: true, moeda: true, statusFechamento: true, diferenca: true } } } }), ultimaLeituraProstake(db), baseFixa(db)]);
  return montarQuadro({ baseNova, foto: foto ? { data: foto.data, casas: foto.casas.map((c) => ({ ...c, diferenca: c.diferenca == null ? null : Number(c.diferenca) })) } : null, prostake });
}
var dynamic = "force-dynamic";
async function GET() {
  try {
    const db = memoConfig(prisma);
    const { corpo: corpo9 } = await painelComCache(db, obterCotacao, async (cotacao) => {
      const [painel, base2, conferencia] = await Promise.all([painelExtensao(db, cotacao?.valor ?? null), baseDoMes(db, mesBrasilia(/* @__PURE__ */ new Date())), carregarQuadro(db).catch(() => null)]);
      return { ...painel, bancaBase: base2?.base ?? null, conferencia };
    });
    return NextResponse.json(corpo9);
  } catch (e) {
    if (e instanceof CotacaoIndisponivel) return NextResponse.json({ error: e.message }, { status: 503 });
    return jsonDoErro(e, "Erro ao montar o painel");
  }
}
var route_exports2 = {};
__export(route_exports2, { GET: () => GET2, POST: () => POST, dynamic: () => dynamic2 });
init_define_process_env();
init_define_process_env();
init_define_process_env();
var getSession = async () => null;
init_define_process_env();
init_define_process_env();
var leituraSuspeita = (anterior, novo) => anterior > 0 && (novo === 0 || novo < anterior * 0.5);
init_define_process_env();
init_define_process_env();
init_define_process_env();
var STATUS_AGUARDANDO = /* @__PURE__ */ new Set(["settledPending", "cashoutPending", "cancelPending"]);
var STATUS_ABERTA_FORA = /* @__PURE__ */ new Set(["settled", "settledManual", "cashout", "cancelled", ...STATUS_AGUARDANDO]);
function mesmaApostaStake(a, b) {
  const ka = chaveGemeaStake(a.descricao);
  const datada = (x) => !/^stake:aposta:(aovivo|multipla):/.test(x.idExterno);
  const ms2 = (x) => new Date(x.data).getTime();
  return datada(a) && datada(b) && a.odd != null && b.odd != null && !!ka && ka === chaveGemeaStake(b.descricao) && Math.abs(a.valor - b.valor) < 5e-3 && Math.abs(a.odd - b.odd) <= 0.0100001 && Math.abs(ms2(a) - ms2(b)) <= 30 * 6e4;
}
function chaveGemeaStake(descricao) {
  const d = descricao.replace(/^Colar página — /, "");
  const times = d.split(" — ")[0]?.trim() ?? "";
  const i = d.lastIndexOf(": ");
  const selecao = i >= 0 ? d.slice(i + 2).trim().toLowerCase().replace(/\s+/g, " ") : "";
  const parte = (d.match(/\b(mapa|map|set|parte|half)\s*\d+|\b\d+\s*[ºª°]?\s*(set|parte|tempo|half)\b/gi) ?? []).map((x) => x.toLowerCase().replace(/\s+/g, " ")).join(",");
  return times.includes(" x ") && selecao ? `${times}|${parte}|${selecao}` : null;
}
init_define_process_env();
init_define_process_env();
function mesmaAposta1win(a, b) {
  const comId = (x) => /^1win:bet:\d+$/.test(x.idExterno);
  const semId = (x) => x.idExterno.startsWith("1win:bet:c:");
  const minuto = (x) => Math.floor(new Date(x.data).getTime() / 6e4);
  return (comId(a) && semId(b) || semId(a) && comId(b)) && Math.abs(a.valor - b.valor) < 5e-3 && minuto(a) === minuto(b);
}
init_define_process_env();
function minutoDaTransacaoDuel(idExterno) {
  return /^(duel:(?:DEPOSITO|SAQUE):\d{4}-\d{2}-\d{2}T\d{2}:\d{2}):/.exec(idExterno)?.[1] ?? null;
}
function mesmaTransacaoDuel(a, b) {
  const m = minutoDaTransacaoDuel(a.idExterno);
  return !!m && m === minutoDaTransacaoDuel(b.idExterno) && Math.abs(a.valor - b.valor) <= Math.max(0.02, Math.max(a.valor, b.valor) * 1e-3) + 1e-9;
}
init_define_process_env();
var CasaNaoEncontrada = class extends Error {
  constructor() {
    super("Casa não encontrada.");
  }
};
async function arquivarCasas(tx, ids, arquivada, usuarioId) {
  const unicos = [...new Set(ids)].sort();
  if (unicos.length === 0) return 0;
  const travadas = await tx.$queryRaw`SELECT id FROM "Casa" WHERE id = ANY(${unicos}) ORDER BY id FOR UPDATE`;
  if (travadas.length !== unicos.length) throw new CasaNaoEncontrada();
  const mudar = await tx.casa.findMany({ where: { id: { in: unicos }, arquivada: !arquivada }, select: { id: true, saldoAtual: true } });
  if (mudar.length === 0) return 0;
  await tx.casa.updateMany({ where: { id: { in: mudar.map((c) => c.id) } }, data: { arquivada, arquivadaEm: arquivada ? /* @__PURE__ */ new Date() : null } });
  await tx.historico.createMany({ data: mudar.map((c) => ({ casaId: c.id, valorAnterior: c.saldoAtual, valorNovo: c.saldoAtual, diferenca: 0, tipo: arquivada ? "ARQUIVADA" : "DESARQUIVADA", usuarioId: usuarioId ?? null })) });
  return mudar.length;
}
init_define_process_env();
var TIPO_LOGIN = "contas-login";
var CONTA_MISTA = "mista";
var RE_CONTA = /^(mista|[a-z0-9]{2,20}:[0-9a-f]{8})$/;
var MAIS_NOVO3 = [{ criadoEm: "desc" }, { id: "desc" }];
async function lerMapa(db) {
  const r = await db.backup.findFirst({ where: { tipo: TIPO_LOGIN }, orderBy: MAIS_NOVO3, select: { arquivoUrl: true } });
  try {
    const m = r?.arquivoUrl ? JSON.parse(r.arquivoUrl) : {};
    return m && typeof m === "object" && !Array.isArray(m) ? m : {};
  } catch {
    return {};
  }
}
async function conferirContaLogada(tx, casa, conta, gravar) {
  if (conta === CONTA_MISTA) throw new ErroMovimentacao(409, `As páginas de ${casa.nome} nesta rodada são de duas contas diferentes (uma aba com outra conta logada). Nada foi gravado: deixe só a conta certa logada e leia de novo.`);
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(4120413)`;
  const mapa = await lerMapa(tx);
  const guardada = mapa[casa.id]?.conta;
  if (guardada === conta) return;
  if (guardada) throw new ErroMovimentacao(409, `Outra conta logada em ${casa.nome}: a conta lida agora não é a que a extensão conhece para esta casa. Nada foi gravado. Entre na conta certa e leia de novo; se trocou de conta de propósito, cadastre a nova como outra conta (Adicionar conta).`);
  if (!gravar) return;
  const novo = { ...mapa, [casa.id]: { conta, desde: (/* @__PURE__ */ new Date()).toISOString() } };
  await tx.backup.create({ data: { tipo: TIPO_LOGIN, arquivoUrl: JSON.stringify(novo), criadoEm: /* @__PURE__ */ new Date() } });
  const velhos = await tx.backup.findMany({ where: { tipo: TIPO_LOGIN }, orderBy: MAIS_NOVO3, skip: 20, select: { id: true } });
  if (velhos.length) await tx.backup.deleteMany({ where: { id: { in: velhos.map((v) => v.id) } } });
}
init_define_process_env();
var PREFIXO_RESOLVIDA = "oddsturbo:resolvida:";
var RE_RESOLVIDA = /^oddsturbo:resolvida:([0-9a-f]{8}):(\d+\.\d{2}):\d+$/;
var RE_ABERTA = /^oddsturbo:(?:aberta|[A-Z0-9]{6,12}):([0-9a-f]{8}):(\d+\.\d{2}):(\d+\.\d{2})(?::\d+)?$/;
function casarResolvidas(resolvidas, idsApp) {
  const porChaveRes = /* @__PURE__ */ new Map();
  for (const r of resolvidas) {
    const m = RE_RESOLVIDA.exec(r.id);
    if (!m) continue;
    const k = `${m[1]}:${m[2]}`;
    (porChaveRes.get(k) ?? porChaveRes.set(k, []).get(k)).push(r);
  }
  const porChaveApp = /* @__PURE__ */ new Map();
  for (const id of new Set(idsApp)) {
    const m = id ? RE_ABERTA.exec(id) : null;
    if (!m) continue;
    const k = `${m[1]}:${m[2]}`;
    (porChaveApp.get(k) ?? porChaveApp.set(k, []).get(k)).push({ id, retorno: Number(m[3]), valor: Number(m[2]) });
  }
  const out = /* @__PURE__ */ new Map();
  for (const [k, rs] of porChaveRes) {
    const as = porChaveApp.get(k) ?? [];
    if (rs.length !== 1 || as.length !== 1) continue;
    const [r] = rs;
    const [a] = as;
    if (!(a.valor > 0) || !(a.retorno > 0)) continue;
    const odd = Number((a.retorno / a.valor).toFixed(2));
    const retorno = r.resultado === "GREEN" ? a.retorno : r.resultado === "RED" ? 0 : r.resultado === "VOID" ? a.valor : null;
    if (retorno == null) continue;
    out.set(r.id, { idAberta: a.id, odd, retorno });
  }
  return out;
}
var chaveDe = (id) => {
  const m = RE_RESOLVIDA.exec(id);
  return m ? `${m[1]}:${m[2]}` : "";
};
function ligarResolvidas(lista2, idDe, idsApp, aplicar) {
  const chavesAbertas = new Set(lista2.map((x) => RE_ABERTA.exec(idDe(x))).filter((m) => !!m).map((m) => `${m[1]}:${m[2]}`));
  const res = lista2.filter((x) => idDe(x).startsWith(PREFIXO_RESOLVIDA) && !chavesAbertas.has(chaveDe(idDe(x))));
  if (!lista2.some((x) => idDe(x).startsWith(PREFIXO_RESOLVIDA))) return lista2;
  const pares = casarResolvidas(res.map((x) => ({ id: idDe(x), valor: x.valor, resultado: x.resultado })), idsApp);
  const fechadas = new Set([...pares.values()].map((p) => p.idAberta));
  return lista2.flatMap((x) => {
    const id = idDe(x);
    if (!id.startsWith(PREFIXO_RESOLVIDA)) return fechadas.has(id) ? [] : [x];
    const p = pares.get(id);
    return p ? [aplicar(x, p)] : [];
  });
}
var DIA = 24 * 60 * 60 * 1e3;
var HORA = 60 * 60 * 1e3;
var DOIS_DIAS = 2 * DIA;
var FOLGA_VENDA_P2P_MS = 15 * 6e4;
function ordemP2PJaNoSaldo(t, ref) {
  if (!ref) return false;
  const limite = t.semHora ? t.data.getTime() + DIA : t.data.getTime() + (t.tipo === "DEPOSITO" ? 36e5 : FOLGA_VENDA_P2P_MS);
  return ref.getTime() >= limite;
}
var INICIO_P2P_AUTOMATICA = /* @__PURE__ */ new Date("2026-12-01T03:00:00.000Z");
var transacaoZ = external_exports.object({ idExterno: external_exports.string().trim().min(1).max(200), tipo: external_exports.enum(["DEPOSITO", "SAQUE"]), valor: external_exports.number().finite().positive(), moeda: external_exports.enum(["BRL", "USD"]), data: external_exports.coerce.date(), statusCasa: external_exports.enum(["CONCLUIDO", "PENDENTE"]), semHora: external_exports.boolean().optional(), valorBrl: external_exports.number().finite().positive().optional() }).strip();
var TRES_HORAS = 3 * 60 * 60 * 1e3;
var apostaZ = external_exports.object({ idExterno: external_exports.string().trim().min(1).max(200), descricao: external_exports.string().trim().min(1).max(300), odd: external_exports.number().finite().positive().max(1e5).nullable().optional(), valor: external_exports.number().finite().nonnegative(), moeda: external_exports.enum(["BRL", "USD"]), data: external_exports.coerce.date(), situacao: external_exports.enum(["ABERTA", "ENCERRADA"]), resultado: external_exports.enum(["GREEN", "RED", "VOID", "CASHOUT"]).optional(), retorno: external_exports.number().finite().nonnegative().optional(), fechadaEm: external_exports.coerce.date().optional(), inicioJogo: external_exports.coerce.date().optional(), dataDaAposta: external_exports.boolean().optional(), talvezAberta: external_exports.boolean().optional(), semValorApostado: external_exports.boolean().optional(), idAntigo: external_exports.string().trim().min(1).max(200).optional() }).strip().refine((a) => a.semValorApostado ? a.valor === 0 && a.situacao === "ENCERRADA" && a.resultado === "GREEN" && (a.retorno ?? 0) > 0 : a.valor > 0, { message: "valor 0 só em aposta ganha sem valor apostado (semValorApostado)" }).refine((a) => !a.talvezAberta || a.situacao === "ENCERRADA" && a.resultado === "RED", { message: "talvezAberta só em aposta lida como perdida" }).refine((a) => a.situacao === "ABERTA" ? a.resultado === void 0 && a.retorno === void 0 : a.resultado !== void 0 && (a.retorno !== void 0 || a.idExterno.startsWith(PREFIXO_RESOLVIDA)), { message: "resultado e retorno só (e sempre) em aposta encerrada" });
function inicioDoDiaBrasilia(d) {
  return new Date(Math.floor((d.getTime() - TRES_HORAS) / DIA) * DIA + TRES_HORAS);
}
var leituraSchema = external_exports.object({ casaId: external_exports.string().min(1), leitor: external_exports.string().trim().min(1).max(60), saldo: external_exports.object({ valor: external_exports.number().finite().nonnegative(), moeda: external_exports.enum(["BRL", "USD"]) }).strip().optional().nullable(), transacoes: external_exports.array(transacaoZ).max(500).default([]), apostas: external_exports.array(apostaZ).max(500).default([]), automatico: external_exports.boolean().optional(), saldoConfirmado: external_exports.boolean().optional(), conta: external_exports.string().regex(RE_CONTA).optional(), apostasDaRodada: external_exports.array(apostaZ).max(500).default([]), abertasNaCasa: external_exports.object({ leitor: external_exports.string().trim().min(1).max(60), em: external_exports.coerce.date(), apostas: external_exports.array(external_exports.object({ idExterno: external_exports.string().min(1).max(200).optional(), descricao: external_exports.string().max(300).optional(), valor: external_exports.number().finite().nonnegative(), odd: external_exports.number().finite().nullable().optional(), data: external_exports.coerce.date() }).strip()).max(500) }).strip().optional(), todasNaCasa: external_exports.object({ leitor: external_exports.string().trim().min(1).max(60), em: external_exports.coerce.date(), desde: external_exports.coerce.date().nullable(), tabelaDesde: external_exports.coerce.date(), cartoes: external_exports.array(external_exports.object({ idExterno: external_exports.string().regex(/^duel:ticket:\d{5,25}$/), descricao: external_exports.string().max(300).optional(), valor: external_exports.number().finite().positive(), odd: external_exports.number().finite().nullable().optional(), data: external_exports.coerce.date(), aberta: external_exports.boolean(), resultado: external_exports.enum(["GREEN", "RED", "VOID", "CASHOUT"]).optional(), retorno: external_exports.number().finite().nonnegative().optional(), inicioJogo: external_exports.coerce.date().optional() }).strip()).max(500) }).strip().optional(), escolhas: external_exports.array(external_exports.object({ idExterno: external_exports.string().min(1).max(200), incluir: external_exports.boolean().optional(), aberta: external_exports.boolean().optional() }).strip()).max(500).default([]) }).strip();
var aprovarSchema = external_exports.object({ itens: external_exports.array(external_exports.object({ id: external_exports.string().min(1), destino: external_exports.string().min(1), valorBrl: external_exports.number().finite().positive().optional().nullable(), cotacao: external_exports.number().positive().optional().nullable() }).strict()).min(1).max(200) }).strict();
var CAMPOS_DE_TEXTO = /* @__PURE__ */ new Set(["texto", "bruto", "html"]);
function recusarTextoDaPagina(v, prof = 0) {
  if (!v || typeof v !== "object" || prof > 4) return;
  if (Array.isArray(v)) return v.slice(0, 1e3).forEach((x) => recusarTextoDaPagina(x, prof + 1));
  for (const [k, x] of Object.entries(v)) {
    if (CAMPOS_DE_TEXTO.has(k)) throw new ErroMovimentacao(400, `${k}: o texto da página não é aceito (só os dados extraídos).`);
    recusarTextoDaPagina(x, prof + 1);
  }
}
function validar2(schema, entrada2) {
  const r = schema.safeParse(entrada2);
  if (!r.success) {
    throw new ErroMovimentacao(400, r.error.issues.map((i) => `${i.path.join(".") || "entrada"}: ${i.message}`).join("; "));
  }
  return r.data;
}
function refletidoNoSaldo(item, ultimaLeituraSaldoEm) {
  if (!ultimaLeituraSaldoEm) return false;
  const momento = item.tipo === "SAQUE" ? item.data : item.concluidoEm ?? item.data;
  return ultimaLeituraSaldoEm.getTime() >= momento.getTime();
}
function efeitoNoSaldo(apostas) {
  let t = 0;
  for (const a of apostas) {
    if (!a.incluir) continue;
    if (a.acao === "APOSTA") t -= a.valor;
    else if (a.acao === "APOSTA_E_RESULTADO") t += (a.retorno ?? 0) - a.valor;
    else if (a.acao === "RESULTADO") t += a.retorno ?? 0;
  }
  return Math.round(t * 100) / 100;
}
var JANELA_DUPLICADO = 10 * 60 * 1e3;
var FOLGA_RELOGIO = 5 * 6e4;
var DOIS_MIN_MS = 2 * 6e4;
function ticketDe(x) {
  return /^duel:ticket:(\d{5,25})$/.exec(x.idExterno ?? "")?.[1] ?? /Ticket ID (\d{5,25})/.exec(x.descricao ?? "")?.[1] ?? null;
}
var mesmaDuel = (x, m) => Math.abs(Number(x.valor) - Number(m.valor)) <= 0.02 + 1e-9 && Math.abs(x.data.getTime() - m.data.getTime()) <= DOIS_MIN_MS;
var AVISO_REABRIR = 'Estava como perdida na extensão (Payout "-") e está na My Bets → Open: volta a ficar aberta.';
var AVISO_CRIAR = "Está na My Bets → Open e não existe na extensão (feita antes da linha mais antiga da tabela Sports lida): entra como aberta pelo Ticket ID.";
var REGRAS_SUMIDA = { stake: { prefixos: ["stake:aposta:"], mesma: (x, m) => {
  if (x.idExterno === m.idExterno) return true;
  const semInicio = (id) => !!id && /^stake:aposta:(aovivo|multipla):/.test(id);
  return Math.abs(x.valor - m.valor) < 5e-3 && (x.odd == null || m.odd == null || Math.abs(x.odd - m.odd) <= 0.0100001) && (semInicio(x.idExterno) || semInicio(m.idExterno) || Math.abs(x.data.getTime() - m.data.getTime()) <= 30 * 6e4);
} }, duel: { prefixos: ["duel:bet:", "duel:ticket:"], mesma: (x, m) => {
  const a = ticketDe(x);
  const b = ticketDe(m);
  return a && b ? a === b : mesmaDuel(x, m);
} }, oddsturbo: { prefixos: ["oddsturbo:"], mesma: (x, m) => mesmaOddsturbo(x.idExterno, m.idExterno) }, jogai: { prefixos: ["jogai:bet:"], mesma: (x, m) => x.idExterno === m.idExterno }, velvetspin: { prefixos: ["velvetspin:bet:"], mesma: (x, m) => x.idExterno === m.idExterno }, golazo: { prefixos: ["golazo:bet:"], mesma: (x, m) => x.idExterno === m.idExterno }, augebet: { prefixos: ["augebet:bet:"], mesma: (x, m) => x.idExterno === m.idExterno } };
function mesmaOddsturbo(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  const partes = (id) => {
    const p = id.split(":");
    const codigo = /^[A-Z0-9]{6,12}$/.test(p[1] ?? "") ? p[1] : null;
    return { codigo, sel: p[2], valor: Number(p[3]), retorno: Number(p[4]) };
  };
  const x = partes(a);
  const y = partes(b);
  if (x.codigo && y.codigo) return x.codigo === y.codigo;
  if (!x.sel || x.sel !== y.sel || !Number.isFinite(x.valor) || Math.abs(x.valor - y.valor) > 1e-3) return false;
  return Number.isFinite(x.retorno) && Number.isFinite(y.retorno) && Math.abs(x.retorno - y.retorno) <= x.valor * 5e-3 + 0.0100001;
}
function parOddsturbo(id, guardadas, quer) {
  const m = /^oddsturbo:(?:aberta|[A-Z0-9]{6,12}):([0-9a-f]{8}):(\d+\.\d{2}):(\d+\.\d{2})(?::(\d+))?$/.exec(id);
  if (!m) return void 0;
  const [, sel, v, r, n2] = m;
  const tol = Number(v) * 5e-3 + 0.011;
  const re = quer === "aberta" ? /^oddsturbo:aberta:([0-9a-f]{8}):(\d+\.\d{2}):(\d+\.\d{2}):\d+$/ : /^oddsturbo:(?!aberta:)[A-Z0-9]{6,12}:([0-9a-f]{8}):(\d+\.\d{2}):(\d+\.\d{2})$/;
  const mesmas = guardadas.filter((g) => {
    const x2 = re.exec(g.idExterno ?? "");
    return !!x2 && x2[1] === sel && x2[2] === v;
  });
  if (mesmas.length !== 1 || n2 && n2 !== "1") return void 0;
  const x = re.exec(mesmas[0].idExterno ?? "");
  return Math.abs(Number(x[3]) - Number(r)) <= tol ? mesmas[0] : void 0;
}
function criarServicoLeituras({ db, svc, escolherOrigem: escolherOrigem2 = escolherOrigem, origemP2P: origemP2P2 = origemP2P }) {
  const transacao = async (fn) => {
    try {
      return await db.$transaction(fn, { timeout: 5e4, maxWait: 5e3 });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (e?.code === "P2028" || /expired transaction|Transaction already closed|Unable to start a transaction/i.test(msg)) throw new ErroMovimentacao(503, "A conferência não terminou a tempo (muitas apostas de uma vez ou servidor ocupado) e nada foi gravado: tente de novo.");
      throw e;
    }
  };
  async function corteDaCasa(tx, casa) {
    if (casa.leituraDesde) return casa.leituraDesde;
    const ini = await tx.movimentacao.findFirst({ where: { casaId: casa.id, tipo: "SALDO_INICIAL" }, orderBy: { data: "asc" }, select: { data: true } });
    return ini?.data ?? /* @__PURE__ */ new Date(0);
  }
  const aplicarLeitura = (...a) => svc.aplicar(a[0], a[1], a[2], a[3], a[4], a[5], a[6], { pararEmZero: true });
  async function processar(tx, d, gravar, usuarioId, cotacao = null, efeitoApostasDaRodada = 0) {
    const casaLinha = (await svc.bloquearCasas(tx, [d.casaId])).get(d.casaId);
    const casa = await tx.casa.findUniqueOrThrow({ where: { id: d.casaId } });
    if (d.saldo && d.saldo.moeda !== casa.moeda) throw new ErroMovimentacao(409, `A página mostra ${d.saldo.moeda}, mas ${casa.nome} está em ${casa.moeda} na extensão. Nada foi gravado.`);
    const outraMoeda = [...d.transacoes, ...d.apostas].find((t) => t.moeda !== casa.moeda);
    if (outraMoeda) throw new ErroMovimentacao(409, `Há transações em ${outraMoeda.moeda}, mas ${casa.nome} está em ${casa.moeda} na extensão. Nada foi gravado.`);
    const mistura = await idsDeOutraConta(tx, casa.id, [...d.transacoes.map((t) => t.idExterno), ...d.apostas.map((a) => a.idExterno), ...(d.abertasNaCasa?.apostas ?? []).map((a) => a.idExterno ?? ""), ...(d.todasNaCasa?.cartoes ?? []).map((c) => c.idExterno)]);
    if (mistura) throw new ErroMovimentacao(409, textoMistura(casa.nome, mistura));
    if (d.conta) await conferirContaLogada(tx, casa, d.conta, gravar);
    const corte = await corteDaCasa(tx, casa);
    const agora = /* @__PURE__ */ new Date();
    const ordensP2PNoSaldoLido = [];
    const r = { novas: 0, jaLancadas: 0, atualizadas: 0, jaVistas: 0, antesDoCorte: 0, pendentesNaCasa: 0 };
    const itens = [];
    const vistos = /* @__PURE__ */ new Set();
    const casadas = /* @__PURE__ */ new Set();
    for (const t of d.transacoes) {
      if (vistos.has(t.idExterno)) continue;
      vistos.add(t.idExterno);
      const valor2 = arred(t.valor);
      const linha2 = (situacao) => itens.push({ idExterno: t.idExterno, tipo: t.tipo, valor: valor2, data: t.data, statusCasa: t.statusCasa, situacao });
      const cotOrdem = t.valorBrl != null ? t.valorBrl / t.valor : NaN;
      const ordemP2P = d.leitor === "p2p" && casa.moeda === "USD" && CASA_MANUAL.p2p.test(casa.nome) && cotOrdem >= 3 && cotOrdem <= 10;
      const corteT = ordemP2P && corte < INICIO_P2P_AUTOMATICA ? INICIO_P2P_AUTOMATICA : corte;
      if (t.data < (t.semHora ? inicioDoDiaBrasilia(corteT) : corteT)) {
        r.antesDoCorte++;
        linha2("antes do corte");
        continue;
      }
      if (t.statusCasa === "PENDENTE") r.pendentesNaCasa++;
      let existente = await tx.itemLeitura.findUnique({ where: { casaId_idExterno: { casaId: casa.id, idExterno: t.idExterno } } });
      const minutoDuel = existente ? null : minutoDaTransacaoDuel(t.idExterno);
      if (minutoDuel) {
        const cs = (await tx.itemLeitura.findMany({ where: { casaId: casa.id, tipo: t.tipo, idExterno: { startsWith: `${minutoDuel}:` } } })).filter((i) => mesmaTransacaoDuel({ idExterno: i.idExterno, valor: Number(i.valor) }, { idExterno: t.idExterno, valor: valor2 }));
        if (cs.length === 1 && !vistos.has(cs[0].idExterno)) {
          existente = cs[0];
          vistos.add(cs[0].idExterno);
        }
      }
      if (existente) {
        if (existente.estado !== "NOVO") {
          r.jaVistas++;
          linha2(existente.estado === "IGNORADO" ? "ignorada" : "já lançada");
          continue;
        }
        const virouConcluido = existente.statusCasa === "PENDENTE" && t.statusCasa === "CONCLUIDO";
        const mudou = virouConcluido || !existente.valor.equals(valor2) || existente.data.getTime() !== t.data.getTime();
        if (mudou) {
          r.atualizadas++;
          if (gravar) {
            await tx.itemLeitura.update({ where: { id: existente.id }, data: { valor: valor2, data: t.data, statusCasa: t.statusCasa, ...virouConcluido ? { concluidoEm: agora } : {} } });
          }
        } else r.jaVistas++;
        linha2(t.statusCasa === "PENDENTE" ? "pendente na casa" : "na caixa de entrada");
        continue;
      }
      let movId = null;
      let porId = await tx.movimentacao.findUnique({ where: { casaId_idExterno: { casaId: casa.id, idExterno: t.idExterno } }, select: { id: true } });
      if (!porId && minutoDuel) {
        const ms2 = (await tx.movimentacao.findMany({ where: { casaId: casa.id, id: { notIn: [...casadas] }, idExterno: { startsWith: `${minutoDuel}:` } }, select: { id: true, idExterno: true, valor: true } })).filter((m) => mesmaTransacaoDuel({ idExterno: m.idExterno ?? "", valor: Number(m.valor) }, { idExterno: t.idExterno, valor: valor2 }));
        if (ms2.length === 1) porId = ms2[0];
      }
      if (porId) movId = porId.id;
      else {
        const tiposMov = ordemP2P ? [t.tipo] : t.tipo === "DEPOSITO" ? ["DEPOSITO", "TRANSF_ENTRADA"] : ["SAQUE", "TRANSF_SAIDA"];
        const candidatas = await tx.movimentacao.findMany({ where: { casaId: casa.id, idExterno: null, id: { notIn: [...casadas] }, tipo: { in: [...tiposMov] }, valor: { gte: valor2 - 0.01, lte: valor2 + 0.01 }, data: { gte: new Date(t.data.getTime() - DOIS_DIAS), lte: new Date(t.data.getTime() + DOIS_DIAS) } }, select: { id: true, data: true } });
        candidatas.sort((a, b) => Math.abs(a.data.getTime() - t.data.getTime()) - Math.abs(b.data.getTime() - t.data.getTime()));
        if (candidatas[0]) {
          movId = candidatas[0].id;
          if (gravar) await tx.movimentacao.update({ where: { id: movId }, data: { idExterno: t.idExterno } });
        }
      }
      if (movId) casadas.add(movId);
      if (movId) r.jaLancadas++;
      else r.novas++;
      const diaDoCorte = !!t.semHora && t.data < corteT;
      linha2(movId ? "já lançada" : t.statusCasa === "PENDENTE" ? "pendente na casa" : diaDoCorte ? "nova — mesmo dia do corte" : "nova");
      if (ordemP2P && !movId && t.statusCasa === "CONCLUIDO") {
        if (gravar) {
          const brl = arred(t.valorBrl);
          const ref = [casa.ultimaLeituraSaldoEm, casa.ultimaAtualizacao].filter((x) => !!x).sort((a, b) => b.getTime() - a.getTime())[0];
          const jaNoAnterior = ordemP2PJaNoSaldo(t, ref);
          const jaNoSaldo = !!d.saldo || jaNoAnterior;
          const compra = t.tipo === "DEPOSITO";
          const numId = t.idExterno.split(":").pop();
          const brlTxt = brl.toFixed(2).replace(".", ",");
          const mov = await tx.movimentacao.create({ data: { casaId: casa.id, tipo: t.tipo, valor: valor2, data: t.data, cotacao: new Prisma.Decimal(brl / valor2).toDecimalPlaces(6, Prisma.Decimal.ROUND_HALF_UP), atualizaBanco: true, aplicaNoSaldo: !jaNoSaldo, idExterno: t.idExterno, descricao: `${compra ? "Compra" : "Venda"} de dólar — P2P ID ${numId} (US$ ${valor2} por R$ ${brlTxt})`, ...compra ? {} : { statusSaque: "RECEBIDO", recebidoEm: t.data, valorRecebidoBrl: brl } } });
          const motivoP2P = `${compra ? "Compra" : "Venda"} na P2P (leitura)`;
          if (!jaNoSaldo) await aplicarLeitura(tx, casaLinha, efeitoMovimentacao(paraMov(mov), { moeda: casa.moeda }), "MOVIMENTACAO", mov.id, motivoP2P, usuarioId);
          else if (!jaNoAnterior) ordensP2PNoSaldoLido.push({ mov, motivo: motivoP2P });
          await tx.itemLeitura.create({ data: { casaId: casa.id, idExterno: t.idExterno, tipo: t.tipo, valor: valor2, moeda: t.moeda, data: t.data, statusCasa: t.statusCasa, concluidoEm: t.data, estado: "APROVADO", movimentacaoId: mov.id } });
        }
        continue;
      }
      if (gravar) {
        await tx.itemLeitura.create({ data: { casaId: casa.id, idExterno: t.idExterno, tipo: t.tipo, valor: valor2, moeda: t.moeda, data: t.data, statusCasa: t.statusCasa, concluidoEm: t.statusCasa === "CONCLUIDO" ? t.data : null, estado: movId ? "JA_LANCADO" : "NOVO", movimentacaoId: movId } });
      }
    }
    const linhasCasa = await tx.movimentacao.findMany({ where: { casaId: casa.id } });
    const movsAntes = linhasCasa.map(paraMov);
    const porIdLinha = new Map(linhasCasa.map((r3) => [r3.id, r3]));
    const resDaAposta = /* @__PURE__ */ new Map();
    for (const r3 of linhasCasa) if (r3.tipo === "RESULTADO" && r3.apostaId) resDaAposta.set(r3.apostaId, r3);
    const naoGravadas = [];
    const resumoRes = (apostaId) => {
      const r3 = resDaAposta.get(apostaId);
      return r3 ? { id: r3.id, resultado: r3.resultado, valor: r3.valor, fechadaEm: r3.fechadaEm, fechadaEmOrigem: r3.fechadaEmOrigem } : null;
    };
    const comoAp = (r3) => ({ id: r3.id, idExterno: r3.idExterno, valor: r3.valor, descricao: r3.descricao, data: r3.data, resultadoDe: resumoRes(r3.id) });
    const apostasDaCasa = () => [...porIdLinha.values()].filter((r3) => r3.tipo === "APOSTA");
    const dec = (v, casas) => v == null ? null : casas == null ? new Prisma.Decimal(v) : new Prisma.Decimal(v).toDecimalPlaces(casas, Prisma.Decimal.ROUND_HALF_UP);
    const novaLinha = (c) => {
      const agoraL = /* @__PURE__ */ new Date();
      const l = { id: `l${randomUUID().replace(/-/g, "")}`, casaId: casa.id, cotacao: null, descricao: null, odd: null, freebet: false, apostaId: null, resultado: null, fechadaEm: null, fechadaEmOrigem: null, fechadaSemResultadoEm: null, statusSaque: null, recebidoEm: null, valorRecebidoBrl: null, atualizaBanco: false, aplicaNoSaldo: true, transferenciaId: null, idExterno: null, criadoEm: agoraL, atualizadoEm: agoraL, ...c };
      porIdLinha.set(l.id, l);
      if (l.tipo === "RESULTADO" && l.apostaId) resDaAposta.set(l.apostaId, l);
      naoGravadas.push(l);
      return l;
    };
    const gravarAcumuladas = async () => {
      if (!naoGravadas.length) return;
      const lote = naoGravadas.splice(0);
      if (!gravar) return;
      for (const tipo of ["APOSTA", "RESULTADO"]) {
        const data = lote.filter((l) => tipo === "APOSTA" ? l.tipo !== "RESULTADO" : l.tipo === "RESULTADO");
        if (data.length) await tx.movimentacao.createMany({ data });
      }
    };
    const atualizarLinha = async (id, dados) => {
      const l = porIdLinha.get(id);
      if (!l) throw new Error(`linha ${id} fora do conjunto da casa`);
      Object.assign(l, dados);
      if (l.tipo === "RESULTADO" && l.apostaId) resDaAposta.set(l.apostaId, l);
      if (gravar && !naoGravadas.includes(l)) await tx.movimentacao.update({ where: { id }, data: dados });
      return l;
    };
    const todasDuel = d.leitor === "duel" && d.todasNaCasa?.leitor === d.leitor && d.abertasNaCasa?.leitor === d.leitor ? d.todasNaCasa : null;
    const oddAntes = new Map(todasDuel ? apostasDaCasa().filter((m) => m.odd != null).map((m) => [m.id, Number(m.odd)]) : []);
    const parNoAll = (m) => {
      if (!todasDuel) return null;
      const tk = ticketDe(m);
      const outras = apostasDaCasa().filter((o) => o.id !== m.id && /^duel:(bet|ticket):/.test(o.idExterno ?? ""));
      if (tk) {
        const cands2 = todasDuel.cartoes.filter((c) => ticketDe(c) === tk);
        if (cands2.length !== 1 || cands2[0].aberta || outras.some((o) => ticketDe(o) === tk)) return null;
        return cands2[0];
      }
      const tickets = new Set(outras.map(ticketDe).filter(Boolean));
      let cands = todasDuel.cartoes.filter((c) => mesmaDuel(c, m) && !tickets.has(ticketDe(c)));
      const gemeas = outras.filter((o) => !ticketDe(o) && cands.some((c) => mesmaDuel(c, o)));
      if (gemeas.some((o) => todasDuel.cartoes.some((c) => mesmaDuel(c, o) && !tickets.has(ticketDe(c)) && !cands.includes(c)))) return null;
      const semResultado = [];
      for (const o of gemeas) {
        const r3 = resDaAposta.get(o.id);
        if (!r3) {
          semResultado.push(o);
          continue;
        }
        const k = cands.findIndex((c) => !c.aberta && c.resultado === r3.resultado && c.retorno !== void 0 && Math.abs(c.retorno - Number(r3.valor)) <= 0.01 + 1e-9);
        if (k < 0) return null;
        cands = cands.filter((_, i) => i !== k);
      }
      if (cands.length === 1 && !semResultado.length) return cands[0].aberta ? null : cands[0];
      if (cands.length >= 2 && cands.length === semResultado.length + 1) {
        const doCartao = [m, ...semResultado].map((x) => {
          const o = oddAntes.get(x.id);
          const iguais = o == null ? [] : cands.filter((c2) => c2.odd != null && c2.odd > 1.001 && Math.abs(c2.odd - o) <= 6e-3);
          return iguais.length === 1 ? iguais[0] : null;
        });
        const c = doCartao[0];
        if (c && doCartao.every(Boolean) && new Set(doCartao).size === cands.length) return c.aberta || !c.resultado || c.retorno === void 0 ? null : c;
      }
      if (cands.length < 2 || cands.length !== semResultado.length + 1) return null;
      const c0 = cands[0];
      if (cands.some((c) => c.aberta || !c.resultado || c.retorno === void 0 || c.resultado !== c0.resultado || Math.abs(c.retorno - c0.retorno) > 0.01 + 1e-9)) return null;
      return c0;
    };
    const guardarTicket = async (m, idTicket) => {
      const tk = ticketDe({ idExterno: idTicket });
      if (tk && !ticketDe(m)) await atualizarLinha(m.id, { descricao: `${m.descricao ?? ""} · Ticket ID ${tk}`.trim() });
    };
    const oddPelaMyBets = async (lista2) => {
      const ehDuelAp = (m) => /^duel:(bet|ticket):/.test(m.idExterno ?? "");
      const porTicket = /* @__PURE__ */ new Map();
      for (const x of lista2) {
        const k = ticketDe(x);
        if (k && !porTicket.has(k)) porTicket.set(k, x);
      }
      const comOdd = async (m, x) => {
        if (m.odd == null && x.odd != null && x.odd > 1.001) await atualizarLinha(m.id, { odd: dec(x.odd, 3) });
      };
      const aps = apostasDaCasa().filter(ehDuelAp);
      const donos = /* @__PURE__ */ new Set();
      for (const m of aps) {
        const k = ticketDe(m);
        if (!k) continue;
        donos.add(k);
        const x = porTicket.get(k);
        if (x) await comOdd(m, x);
      }
      const compativel = (m, c) => {
        const res = resDaAposta.get(m.id);
        if (!res) return true;
        if (c.aberta !== false || !c.resultado || c.retorno === void 0) return false;
        return c.resultado === res.resultado && Math.abs(c.retorno - Number(res.valor)) <= 0.01 + 1e-9;
      };
      const betId = (m) => Number(/^duel:bet:(\d+)$/.exec(m.idExterno ?? "")?.[1] ?? /Bet ID (\d+)/.exec(m.descricao ?? "")?.[1] ?? Infinity);
      const porValor = /* @__PURE__ */ new Map();
      const poe = (v, n2) => (porValor.get(Math.round(v * 100)) ?? porValor.set(Math.round(v * 100), []).get(Math.round(v * 100))).push(n2);
      for (const m of aps) if (!ticketDe(m)) poe(Number(m.valor), { t: m.data.getTime(), a: m });
      for (const [k, x] of porTicket) if (!donos.has(k)) poe(x.valor, { t: x.data.getTime(), c: x });
      for (const nos of porValor.values()) {
        nos.sort((p, q) => p.t - q.t);
        const grupos = [];
        for (const n2 of nos) {
          const g = grupos.at(-1);
          if (g && n2.t - g[g.length - 1].t <= DOIS_MIN_MS) g.push(n2);
          else grupos.push([n2]);
        }
        for (const g of grupos) {
          const as = g.filter((n2) => n2.a).map((n2) => n2.a).sort((p, q) => p.data.getTime() - q.data.getTime() || betId(p) - betId(q));
          const cs = g.filter((n2) => n2.c).map((n2) => n2.c).sort((p, q) => p.data.getTime() - q.data.getTime());
          if (!as.length || as.length !== cs.length || as.some((m) => !Number.isFinite(betId(m))) || as.some((m, i) => !mesmaDuel(cs[i], m) || !compativel(m, cs[i]))) continue;
          for (let i = 0; i < as.length; i++) await comOdd(as[i], cs[i]);
        }
      }
    };
    if (todasDuel) {
      await oddPelaMyBets([...todasDuel.cartoes, ...(d.abertasNaCasa?.apostas ?? []).map((x) => ({ ...x, aberta: true }))]);
      const duelAps = apostasDaCasa().filter((m) => /^duel:(bet|ticket):/.test(m.idExterno ?? ""));
      for (const m of duelAps) {
        const res = resDaAposta.get(m.id);
        if (!res || !/\bBet ID\b/.test(m.descricao ?? "")) continue;
        const tk = ticketDe(m);
        const outras = duelAps.filter((o) => o.id !== m.id);
        const tomados = new Set(outras.map(ticketDe).filter(Boolean));
        const cands = tk ? todasDuel.cartoes.filter((c2) => ticketDe(c2) === tk) : todasDuel.cartoes.filter((c2) => !tomados.has(ticketDe(c2)) && mesmaDuel(c2, m));
        if (cands.length !== 1) continue;
        const c = cands[0];
        if (!tk && (outras.some((o) => !ticketDe(o) && mesmaDuel(c, o)) || todasDuel.cartoes.filter((y) => mesmaDuel(y, m)).length !== 1)) continue;
        if (c.aberta || !c.resultado || c.resultado !== res.resultado || c.retorno === void 0 || Math.abs(c.retorno - Number(res.valor)) > 0.01 + 1e-9) continue;
        const nome2 = (c.descricao ?? "").trim();
        const tkc = ticketDe(c);
        if (!nome2 || !tkc) continue;
        const prefixo = /^Colar página — /.test(m.descricao ?? "") ? "Colar página — " : "";
        await atualizarLinha(m.id, { descricao: `${prefixo}${nome2} · Ticket ID ${tkc}`.slice(0, 300) });
      }
    }
    const itensDuel = todasDuel ? new Map((await tx.itemLeitura.findMany({ where: { casaId: casa.id, idExterno: { startsWith: "duel:" } } })).map((i) => [i.idExterno, i])) : /* @__PURE__ */ new Map();
    const escolhaG8 = async (id, valor2, data, aberta, padrao2 = true) => {
      const item = itensDuel.get(id);
      const ign = item?.estado === "IGNORADO";
      const incluir = escolha.get(id) ?? (padrao2 && !ign);
      if (gravar && escolha.has(id)) {
        if (!incluir && !ign) {
          if (item) await tx.itemLeitura.update({ where: { id: item.id }, data: { estado: "IGNORADO" } });
          else await tx.itemLeitura.create({ data: { casaId: casa.id, idExterno: id, tipo: "APOSTA", valor: valor2, moeda: casa.moeda, data, statusCasa: aberta ? "PENDENTE" : "CONCLUIDO", estado: "IGNORADO" } });
        } else if (incluir && ign) await tx.itemLeitura.delete({ where: { id: item.id } });
      }
      return incluir;
    };
    const reabrir = async (m) => {
      const res = resDaAposta.get(m.id);
      if (!res) return;
      const ef = desfazer(efeitoMovimentacao(paraMov(res), { moeda: casa.moeda }, paraMov(m)));
      porIdLinha.delete(res.id);
      resDaAposta.delete(m.id);
      const k = naoGravadas.indexOf(res);
      if (k >= 0) naoGravadas.splice(k, 1);
      else if (gravar) await tx.movimentacao.delete({ where: { id: res.id } });
      if (ef.saldo !== 0) await aplicarLeitura(tx, casaLinha, ef, "MOVIMENTACAO", m.id, "RESULTADO desfeito (Duel: está na My Bets → Open)", usuarioId);
    };
    const ra = { novas: 0, resultados: 0, jaLancadas: 0, antesDoCorte: 0, deixadasDeFora: 0, confira: 0 };
    const retratoA1 = d.abertasNaCasa && d.abertasNaCasa.leitor === d.leitor && REGRAS_SUMIDA[d.leitor] ? d.abertasNaCasa : null;
    const emApostas = retratoA1 ? { app: arred(apostasDaCasa().filter((m) => !resDaAposta.has(m.id) && !m.fechadaSemResultadoEm).reduce((s2, m) => s2 + Number(m.valor), 0)), casa: arred(retratoA1.apostas.reduce((s2, x) => s2 + x.valor, 0)) } : null;
    const apostas = [];
    const escolha = new Map(d.escolhas.filter((e) => e.incluir !== void 0).map((e) => [e.idExterno, e.incluir]));
    const marcadaAberta = new Set(d.escolhas.filter((e) => e.aberta).map((e) => e.idExterno));
    const aplicaNoSaldo = false;
    const vistasAp = /* @__PURE__ */ new Set();
    const casadasAp = /* @__PURE__ */ new Set();
    const idDaResolvida = /* @__PURE__ */ new Map();
    if (d.leitor === "oddsturbo") d.apostas = ligarResolvidas(d.apostas, (a) => a.idExterno, apostasDaCasa().map((m) => m.idExterno), (a, p) => {
      idDaResolvida.set(p.idAberta, a.idExterno);
      return { ...a, idExterno: p.idAberta, odd: p.odd, retorno: p.retorno };
    });
    else d.apostas = d.apostas.filter((a) => !a.idExterno.startsWith(PREFIXO_RESOLVIDA) || a.retorno !== void 0);
    for (const [ab, res] of idDaResolvida) {
      if (escolha.has(res)) escolha.set(ab, escolha.get(res));
      if (marcadaAberta.has(res)) marcadaAberta.add(ab);
    }
    const idsAp = [...new Set(d.apostas.map((a) => a.idExterno))];
    const lembradas = /* @__PURE__ */ new Map();
    const comId = /* @__PURE__ */ new Map();
    if (idsAp.length) {
      for (const i of await tx.itemLeitura.findMany({ where: { casaId: casa.id, idExterno: { in: idsAp } } })) lembradas.set(i.idExterno, i);
      const idsSet = new Set(idsAp);
      for (const m of linhasCasa) if (m.idExterno && idsSet.has(m.idExterno)) comId.set(m.idExterno, comoAp(m));
    }
    const idsRetrato = d.abertasNaCasa && d.abertasNaCasa.leitor === d.leitor ? new Set(d.abertasNaCasa.apostas.map((x) => x.idExterno).filter(Boolean)) : null;
    const reservadasAp = new Set([...comId.values()].map((m) => m.id));
    const livre = (id, comReservadas = true) => !casadasAp.has(id) && !(comReservadas && reservadasAp.has(id));
    const dentro = (dt, ini, fim) => dt.getTime() >= ini && dt.getTime() <= fim;
    const perto = (v, alvo, tol) => v != null && Number(v) >= alvo - tol && Number(v) <= alvo + tol;
    for (const lida of d.apostas) {
      if (vistasAp.has(lida.idExterno)) continue;
      let a = lida;
      vistasAp.add(a.idExterno);
      const valor2 = arred(a.valor);
      let retorno = a.retorno != null ? arred(a.retorno) : void 0;
      const t = a.data.getTime();
      const c = corte.getTime();
      if (a.dataDaAposta ? t < c : t < c - TRES_HORAS) {
        const base3 = { idExterno: a.idExterno, descricao: a.descricao, valor: valor2, odd: a.odd ?? null, data: a.data, situacao: a.situacao, resultado: a.resultado, retorno, dataDaAposta: a.dataDaAposta };
        ra.antesDoCorte++;
        const pagaDepois = a.dataDaAposta && (retorno ?? 0) > 0 && t >= c - 7 * DIA;
        if (pagaDepois) ra.confira++;
        apostas.push({ ...base3, acao: "NADA", estado: pagaDepois ? "antes do saldo inicial — confira" : "antes do saldo inicial", incluir: false, escolhivel: false, aviso: pagaDepois ? "Feita antes do saldo inicial e paga: se o pagamento caiu depois dele, esse valor aparece como diferença (lance como ajuste)." : null });
        continue;
      }
      let aviso = null;
      let padrao2 = true;
      if (a.dataDaAposta) {
      } else if (t < c) {
        padrao2 = false;
        aviso = "Evento começou pouco antes do saldo inicial: marque só se apostou ao vivo depois dele.";
      } else if (t < c + DIA) {
        aviso = "Pode ser aposta anterior ao saldo inicial (o evento é até 24 h depois dele); se aparecer divergência, é isso.";
      }
      const ignorada = lembradas.get(a.idExterno) ?? null;
      if (ignorada?.estado === "IGNORADO") padrao2 = false;
      let existente = comId.get(a.idExterno) ?? null;
      let manual = false;
      let trocarId = false;
      const stakeFim = /^stake:aposta:.+:([0-9a-f]{8}:\d+)$/.exec(a.idExterno);
      if (!existente && stakeFim) {
        const novaAoVivo = a.idExterno.startsWith("stake:aposta:aovivo:");
        const t2 = a.data.getTime();
        const [ini, fim] = novaAoVivo ? [t2 - 8 * HORA, t2 + HORA] : [t2 - HORA, t2 + 8 * HORA];
        const irma = apostasDaCasa().filter((m) => {
          const id = m.idExterno;
          if (!id || !livre(m.id) || !dentro(m.data, ini, fim)) return false;
          if (!id.startsWith("stake:aposta:") || !id.endsWith(`:${stakeFim[1]}`)) return false;
          return novaAoVivo ? !id.startsWith("stake:aposta:aovivo:") : id.startsWith("stake:aposta:aovivo:");
        }).sort((x, y) => y.data.getTime() - x.data.getTime())[0];
        if (irma) {
          existente = comoAp(irma);
          trocarId = !novaAoVivo;
        }
      }
      const chave = chaveGemeaStake(a.descricao);
      const datadaStake = !!stakeFim && !/^stake:aposta:(aovivo|multipla):/.test(a.idExterno);
      const stakeDatadaDoApp = (id) => !!id && id.startsWith("stake:aposta:") && !id.startsWith("stake:aposta:aovivo:") && !id.startsWith("stake:aposta:multipla:");
      if (!existente && datadaStake && chave && a.odd != null && !d.apostas.some((x) => x !== lida && mesmaApostaStake(x, a))) {
        const oddA = a.odd;
        const cands = apostasDaCasa().filter((m) => livre(m.id) && dentro(m.data, t - HORA / 2, t + HORA / 2) && perto(m.valor, valor2, 5e-3) && perto(m.odd, oddA, 0.01) && stakeDatadaDoApp(m.idExterno) && chaveGemeaStake(m.descricao ?? "") === chave);
        if (cands.length === 1) existente = comoAp(cands[0]);
      }
      if (!existente && datadaStake && idsRetrato && a.odd != null && !d.apostas.some((x) => x !== lida && Math.abs(x.valor - a.valor) < 5e-3 && x.odd != null && Math.abs(x.odd - a.odd) <= 0.0100001 && Math.abs(x.data.getTime() - t) <= HORA / 2)) {
        const oddA = a.odd;
        const cands = apostasDaCasa().filter((m) => !resDaAposta.has(m.id) && livre(m.id) && dentro(m.data, t - HORA / 2, t + HORA / 2) && perto(m.valor, valor2, 5e-3) && perto(m.odd, oddA, 0.01) && stakeDatadaDoApp(m.idExterno) && !idsRetrato.has(m.idExterno) && !idsAp.includes(m.idExterno));
        if (cands.length === 1) {
          existente = comoAp(cands[0]);
          if (gravar) await atualizarLinha(cands[0].id, { idExterno: a.idExterno });
        }
      }
      if (!existente && datadaStake && stakeFim) {
        const fimId = `:${stakeFim[1]}`;
        if (!d.apostas.some((x) => x !== lida && x.idExterno !== a.idExterno && x.idExterno.endsWith(fimId))) {
          const cands = apostasDaCasa().filter((m) => !resDaAposta.has(m.id) && livre(m.id) && stakeDatadaDoApp(m.idExterno) && m.idExterno !== a.idExterno && m.idExterno.endsWith(fimId) && dentro(m.data, t - 2 * DIA, t + 2 * DIA) && (idsRetrato ? !idsRetrato.has(m.idExterno) : !!m.fechadaSemResultadoEm) && !idsAp.includes(m.idExterno));
          if (cands.length === 1) {
            existente = comoAp(cands[0]);
            if (gravar) await atualizarLinha(cands[0].id, { idExterno: a.idExterno });
          }
        }
      }
      if (!existente && /^1win:bet:\d+$/.test(a.idExterno) && !d.apostas.some((x) => x !== lida && mesmaAposta1win(x, a))) {
        const m0 = t - t % 6e4;
        const cands = apostasDaCasa().filter((m) => livre(m.id) && !!m.idExterno?.startsWith("1win:bet:c:") && dentro(m.data, m0, m0 + 6e4 - 1) && perto(m.valor, valor2, 5e-3));
        if (cands.length === 1) existente = comoAp(cands[0]);
      }
      const mCod = !existente ? /^oddsturbo:(?!aberta:)([A-Z0-9]{6,12}):([0-9a-f]{8}):(\d+\.\d{2}):\d+\.\d{2}$/.exec(a.idExterno) : null;
      if (mCod) {
        const pre = `oddsturbo:${mCod[1]}:${mCod[2]}:${mCod[3]}:`;
        if (!d.apostas.some((x) => x !== lida && x.idExterno !== a.idExterno && x.idExterno.startsWith(pre))) {
          const cands = apostasDaCasa().filter((m) => !!m.idExterno?.startsWith(pre) && m.idExterno !== a.idExterno && livre(m.id, false));
          if (cands.length === 1) existente = comoAp(cands[0]);
        }
      }
      let completar = false;
      let irmaCompleta = false;
      let trocouId = false;
      if (!existente && a.idAntigo) {
        const velha = apostasDaCasa().find((m) => m.idExterno === a.idAntigo && livre(m.id, false)) ?? (a.idExterno.startsWith("oddsturbo:") ? parOddsturbo(a.idAntigo, apostasDaCasa().filter((m) => livre(m.id, false) && !d.apostas.some((x) => x !== lida && (x.idAntigo === m.idExterno || x.idExterno === m.idExterno))), "aberta") : void 0);
        if (velha && !a.idExterno.startsWith("oddsturbo:")) {
          existente = comoAp(velha);
          completar = true;
        } else if (velha) {
          existente = comoAp(velha);
          trocouId = true;
          if (gravar) await atualizarLinha(velha.id, { idExterno: a.idExterno, descricao: a.descricao });
        }
      }
      const mOt = !existente ? /^oddsturbo:aberta:([0-9a-f]{8}:\d+\.\d{2}:\d+\.\d{2}):(\d+)$/.exec(a.idExterno) : null;
      if (mOt) {
        const re = new RegExp(`^oddsturbo:[A-Z0-9]{6,12}:${mOt[1].replace(/\./g, "\\.")}$`);
        const cands = apostasDaCasa().filter((m2) => re.test(m2.idExterno ?? "")).sort((x, y) => x.data.getTime() - y.data.getTime() || x.id.localeCompare(y.id));
        const m = cands.length ? cands[Number(mOt[2]) - 1] : parOddsturbo(a.idExterno, apostasDaCasa().filter((g) => !resDaAposta.has(g.id)), "codigo");
        if (m && livre(m.id, false)) existente = comoAp(m);
      }
      if (!existente && a.idExterno.startsWith("roobet:bet:") && a.situacao === "ENCERRADA") {
        const lucro = arred((retorno ?? 0) - valor2);
        const m0 = t - t % 6e4;
        const irmas = apostasDaCasa().filter((m) => !!m.idExterno?.startsWith("roobet:betid:") && livre(m.id, false) && dentro(m.data, m0, m0 + 6e4 - 1)).map(comoAp);
        const irma = irmas.find((m) => m.resultadoDe && Math.abs(Number(m.resultadoDe.valor) - Number(m.valor) - lucro) < 5e-3);
        if (irma) {
          existente = irma;
          irmaCompleta = true;
        }
      }
      if (!existente) {
        const duelBet = a.idExterno.startsWith("duel:bet:");
        const tolOdd = duelBet ? 0.02 : 0.01;
        const oddA = a.odd;
        const conferirOdd = oddA != null && (!duelBet || a.resultado === "GREEN");
        const [ini, fim] = a.dataDaAposta ? [t - DOIS_DIAS, t + 7 * DIA] : [t - 14 * DIA, t + DOIS_DIAS];
        const cands = apostasDaCasa().filter((m) => livre(m.id, false) && perto(m.valor, valor2, 0.01) && (duelBet ? m.idExterno === null || m.idExterno.startsWith("duel:ticket:") : m.idExterno === null) && (!conferirOdd || m.odd === null || perto(m.odd, oddA, tolOdd)) && dentro(m.data, ini, fim));
        cands.sort((x, y) => Math.abs(x.data.getTime() - t) - Math.abs(y.data.getTime() - t));
        if (cands[0]) {
          existente = comoAp(cands[0]);
          manual = true;
        }
      }
      const duelForaDaOpen = !!a.talvezAberta && d.leitor === "duel" && !!idsRetrato;
      if (duelForaDaOpen && existente && !existente.resultadoDe && /^duel:(bet|ticket):/.test(existente.idExterno ?? "")) continue;
      if (existente) casadasAp.add(existente.id);
      let podeAbrir = false;
      let aberta = false;
      let avisoMarcada = false;
      let fechadaAConferir = false;
      if (a.talvezAberta && existente && !existente.resultadoDe) {
        padrao2 = false;
        aviso = 'Aberta na extensão e o Duel ainda mostra "-": marque só se ela já perdeu.';
      } else if (duelForaDaOpen && !existente) {
        fechadaAConferir = true;
      } else if (a.talvezAberta && !existente) {
        podeAbrir = true;
        aberta = marcadaAberta.has(a.idExterno);
        padrao2 = aberta;
        if (aberta) {
          a = { ...a, situacao: "ABERTA", resultado: void 0, retorno: void 0 };
          retorno = void 0;
        }
      }
      const base2 = { idExterno: a.idExterno, descricao: a.descricao, valor: valor2, odd: a.odd ?? null, data: a.data, situacao: a.situacao, resultado: a.resultado, retorno, dataDaAposta: a.dataDaAposta };
      let acao;
      let estado;
      if (existente && completar) {
        const res = existente.resultadoDe;
        const igual = !!res && a.situacao === "ENCERRADA" && Math.abs(Number(existente.valor) - valor2) < 5e-3 && res.resultado === a.resultado && Math.abs(Number(res.valor) - (retorno ?? 0)) < 5e-3;
        acao = igual ? "NADA" : "COMPLETAR";
        estado = igual ? "já lançada" : "completar com o valor apostado (Bet Id)";
        if (igual && gravar) await atualizarLinha(existente.id, { idExterno: a.idExterno });
      } else if (existente && irmaCompleta) {
        acao = "NADA";
        estado = "já lançada";
      } else if (existente) {
        const res = existente.resultadoDe;
        const reabrivel = !!res && !!todasDuel && a.idExterno.startsWith("duel:bet:") && a.situacao === "ABERTA" && res.resultado === "RED" && Number(res.valor) === 0;
        const cartoesDaLinha = reabrivel ? (d.abertasNaCasa?.apostas ?? []).filter((x) => mesmaDuel(x, { valor: valor2, data: a.data })) : [];
        const dtCartao = (y) => Math.abs(y.data.getTime() - cartoesDaLinha[0].data.getTime());
        const naoPagas = cartoesDaLinha.length === 1 ? d.apostas.filter((y) => y.idExterno.startsWith("duel:bet:") && (y.situacao === "ABERTA" || y.talvezAberta) && mesmaDuel(cartoesDaLinha[0], y)).sort((x, y) => dtCartao(x) - dtCartao(y)) : [];
        const parUnico = naoPagas[0]?.idExterno === a.idExterno && (naoPagas.length === 1 || dtCartao(naoPagas[1]) > dtCartao(naoPagas[0]));
        if (reabrivel && parUnico) {
          acao = "REABRIR";
          estado = "volta para Em apostas (está na My Bets → Open)";
          aviso = AVISO_REABRIR;
          avisoMarcada = true;
        } else if (reabrivel) {
          acao = "NADA";
          estado = "perdida na extensão e talvez na My Bets → Open (par não é único) — confira";
        } else if (res && a.idExterno.startsWith("duel:bet:") && res.resultado === "RED" && Number(res.valor) === 0 && a.situacao === "ENCERRADA" && (retorno ?? 0) > 0) {
          acao = "CORRIGIR_RESULTADO";
          estado = "resultado novo: o Duel pagou (estava como perdida na extensão)";
        } else if (res) {
          const difere = a.situacao === "ENCERRADA" && (res.resultado !== a.resultado || Math.abs(Number(res.valor) - (retorno ?? 0)) > 0.01);
          acao = "NADA";
          estado = difere ? "resultado diferente na extensão — confira" : "já lançada";
          const hora = gravar && !difere ? completarHora(res, a) : null;
          if (hora) await atualizarLinha(res.id, hora);
        } else if (a.situacao === "ENCERRADA") {
          acao = "RESULTADO";
          estado = "resultado novo (aposta já lançada)";
        } else {
          acao = "NADA";
          estado = trocouId ? "já lançada (aberta) — ganha o código da casa e o jogo/mercado na descrição" : "já lançada (aberta)";
        }
      } else if (fechadaAConferir) {
        acao = "APOSTA";
        estado = "nova, fora da My Bets → Open e sem resultado no All — fechada, resultado a conferir (fora do Em apostas)";
      } else {
        acao = a.situacao === "ENCERRADA" ? "APOSTA_E_RESULTADO" : "APOSTA";
        estado = a.situacao === "ENCERRADA" ? "nova (encerrada)" : "nova (aberta)";
      }
      const escolhivel = acao !== "NADA";
      const incluir = escolhivel && (escolha.get(a.idExterno) ?? padrao2);
      if (acao === "NADA") ra.jaLancadas++;
      else if (!incluir) ra.deixadasDeFora++;
      else if (acao === "RESULTADO" || acao === "CORRIGIR_RESULTADO" || acao === "COMPLETAR" || acao === "REABRIR") ra.resultados++;
      else ra.novas++;
      if (aviso && incluir && !avisoMarcada || estado.endsWith("confira")) ra.confira++;
      if (escolhivel && !incluir && ignorada?.estado === "IGNORADO") estado = "deixada de fora antes";
      apostas.push({ ...base2, acao, estado, incluir, escolhivel, aviso, ...avisoMarcada ? { avisoMarcada } : {}, ...podeAbrir ? { podeAbrir, aberta } : {} });
      if (gravar && escolhivel && escolha.has(a.idExterno)) {
        if (!incluir && !ignorada) {
          await tx.itemLeitura.create({ data: { casaId: casa.id, idExterno: a.idExterno, tipo: "APOSTA", valor: valor2, moeda: a.moeda, data: a.data, statusCasa: a.situacao === "ABERTA" ? "PENDENTE" : "CONCLUIDO", estado: "IGNORADO" } });
        } else if (incluir && ignorada?.estado === "IGNORADO") {
          await tx.itemLeitura.delete({ where: { id: ignorada.id } });
        }
      }
      if (!incluir) continue;
      let apostaMov;
      if (existente) {
        if (manual || trocarId) await atualizarLinha(existente.id, { idExterno: a.idExterno });
        apostaMov = porIdLinha.get(existente.id);
      } else {
        apostaMov = novaLinha({ tipo: "APOSTA", valor: dec(valor2), odd: dec(a.odd, 3), data: a.data, cotacao: dec(cotacao, 6), aplicaNoSaldo, idExterno: a.idExterno, descricao: `Colar página — ${a.descricao}`, ...fechadaAConferir ? { fechadaSemResultadoEm: agora } : {} });
        const ef = efeitoMovimentacao(paraMov(apostaMov), { moeda: casa.moeda });
        if (ef.saldo !== 0) await aplicarLeitura(tx, casaLinha, ef, "MOVIMENTACAO", apostaMov.id, "APOSTA criada (Colar página)", usuarioId);
      }
      if (acao === "COMPLETAR") {
        const apAntiga = paraMov(apostaMov);
        const apNova = await atualizarLinha(apostaMov.id, { valor: dec(valor2), idExterno: a.idExterno });
        const resId = existente.resultadoDe?.id;
        const resAntiga = resId ? { ...porIdLinha.get(resId) } : null;
        const ctx = { moeda: casa.moeda };
        let resNova = null;
        if (resAntiga && a.situacao === "ENCERRADA") resNova = await atualizarLinha(resAntiga.id, { resultado: a.resultado ?? null, valor: dec(retorno), ...completarHora(resAntiga, a) ?? {} });
        else if (a.situacao === "ENCERRADA") resNova = novaLinha({ tipo: "RESULTADO", valor: dec(retorno), data: a.data, cotacao: dec(cotacao, 6), aplicaNoSaldo, apostaId: apNova.id, ...horaDaLeitura(a), resultado: a.resultado ?? null, descricao: "Colar página" });
        const ef = somarEfeitos([desfazer(efeitoApostaComResultado(apAntiga, resAntiga ? paraMov(resAntiga) : null, ctx)), efeitoApostaComResultado(paraMov(apNova), resNova ? paraMov(resNova) : resAntiga ? paraMov(resAntiga) : null, ctx)]);
        if (ef.saldo !== 0) await aplicarLeitura(tx, casaLinha, ef, "MOVIMENTACAO", apNova.id, "APOSTA completada (Roobet, Bet Id)", usuarioId);
      }
      if (acao === "REABRIR") await reabrir(apostaMov);
      if (acao === "CORRIGIR_RESULTADO") {
        const antiga = { ...porIdLinha.get(existente.resultadoDe.id) };
        const nova = await atualizarLinha(antiga.id, { resultado: a.resultado ?? null, valor: dec(retorno), descricao: "Colar página (corrigido: o Duel pagou)", ...completarHora(antiga, a) ?? {} });
        const ap = paraMov(apostaMov);
        const ef = diferencaEdicao(paraMov(antiga), paraMov(nova), { moeda: casa.moeda }, ap, ap);
        if (ef.saldo !== 0) await aplicarLeitura(tx, casaLinha, ef, "MOVIMENTACAO", nova.id, "RESULTADO corrigido (Colar página)", usuarioId);
      }
      if (acao === "RESULTADO" || acao === "APOSTA_E_RESULTADO") {
        const resMov = novaLinha({ tipo: "RESULTADO", valor: dec(retorno), data: a.data, cotacao: dec(cotacao, 6), aplicaNoSaldo, apostaId: apostaMov.id, ...horaDaLeitura(a), resultado: a.resultado ?? null, descricao: "Colar página" });
        const ef = efeitoMovimentacao(paraMov(resMov), { moeda: casa.moeda }, paraMov(apostaMov));
        if (ef.saldo !== 0) await aplicarLeitura(tx, casaLinha, ef, "MOVIMENTACAO", resMov.id, "RESULTADO criado (Colar página)", usuarioId);
      }
    }
    await gravarAcumuladas();
    for (const id of casadasAp) {
      const l = porIdLinha.get(id);
      if (l?.fechadaSemResultadoEm) l.fechadaSemResultadoEm = null;
    }
    if (gravar && casadasAp.size) await tx.movimentacao.updateMany({ where: { id: { in: [...casadasAp] }, fechadaSemResultadoEm: { not: null } }, data: { fechadaSemResultadoEm: null } });
    const retrato = d.abertasNaCasa;
    const regraSumida = retrato && retrato.leitor === d.leitor ? REGRAS_SUMIDA[retrato.leitor] : void 0;
    const ctxCasa = { moeda: casa.moeda };
    if (retrato && regraSumida) {
      const limiteCriado = retrato.em.getTime() - FOLGA_RELOGIO;
      const abertasApp = apostasDaCasa().filter((m) => !resDaAposta.has(m.id) && !m.fechadaSemResultadoEm && regraSumida.prefixos.some((p) => !!m.idExterno?.startsWith(p)) && !casadasAp.has(m.id) && m.criadoEm.getTime() < limiteCriado).sort((x, y) => x.data.getTime() - y.data.getTime() || (x.idExterno ?? "").localeCompare(y.idExterno ?? ""));
      const cartaoTomado = /* @__PURE__ */ new Map();
      if (retrato.leitor === "duel") {
        for (const x of retrato.apostas) {
          const tkx = ticketDe(x);
          const dono = tkx ? apostasDaCasa().find((o) => ticketDe(o) === tkx) : void 0;
          if (dono?.idExterno && !cartaoTomado.has(x)) cartaoTomado.set(x, dono.idExterno);
        }
        const lidasAbertas = d.apostas.filter((a) => a.idExterno.startsWith("duel:bet:") && a.situacao === "ABERTA" && !a.talvezAberta);
        const pares = lidasAbertas.flatMap((a) => retrato.apostas.filter((x) => regraSumida.mesma(x, { ...a, odd: a.odd ?? null })).map((x) => ({ a, x, dt: Math.abs(x.data.getTime() - a.data.getTime()) })));
        pares.sort((p, q) => p.dt - q.dt);
        const usadas = /* @__PURE__ */ new Set();
        for (const p of pares) {
          if (usadas.has(p.a.idExterno) || cartaoTomado.has(p.x) || [...cartaoTomado.values()].includes(p.a.idExterno)) continue;
          usadas.add(p.a.idExterno);
          cartaoTomado.set(p.x, p.a.idExterno);
        }
      }
      for (const m of abertasApp) {
        const app = { idExterno: m.idExterno, descricao: m.descricao, valor: Number(m.valor), odd: m.odd == null ? null : Number(m.odd), data: m.data };
        if (retrato.apostas.some((x) => regraSumida.mesma(x, app) && (cartaoTomado.get(x) ?? app.idExterno) === app.idExterno)) continue;
        const descricao = (m.descricao ?? "").replace(/^Colar página — /, "");
        const c = todasDuel ? parNoAll(m) : null;
        if (c && c.resultado && c.retorno !== void 0) {
          const incluir2 = await escolhaG8(app.idExterno, app.valor, m.data, false);
          if (incluir2) ra.resultados++;
          else ra.deixadasDeFora++;
          apostas.push({ idExterno: app.idExterno, descricao, valor: app.valor, odd: app.odd, data: m.data, situacao: "ENCERRADA", resultado: c.resultado, retorno: c.retorno, acao: "RESULTADO", estado: "resultado pela My Bets → All (saiu da Open)", incluir: incluir2, escolhivel: true, aviso: null });
          if (incluir2) {
            const res = novaLinha({ tipo: "RESULTADO", valor: dec(c.retorno), data: m.data, cotacao: dec(cotacao, 6), aplicaNoSaldo, apostaId: m.id, ...horaDaLeitura({ inicioJogo: c.inicioJogo ?? null }), resultado: c.resultado, descricao: "Colar página (My Bets → All)" });
            await guardarTicket(m, c.idExterno);
            const ef = efeitoMovimentacao(paraMov(res), ctxCasa, paraMov(m));
            if (ef.saldo !== 0) await aplicarLeitura(tx, casaLinha, ef, "MOVIMENTACAO", res.id, "RESULTADO criado (My Bets → All)", usuarioId);
          }
          continue;
        }
        const incluir = escolha.get(app.idExterno) ?? true;
        if (incluir) ra.sumidas = (ra.sumidas ?? 0) + 1;
        else ra.deixadasDeFora++;
        const foraDoAll = !!todasDuel && !c && !!todasDuel.desde && m.data.getTime() < todasDuel.desde.getTime() - DOIS_MIN_MS;
        apostas.push({ idExterno: app.idExterno, descricao, valor: app.valor, odd: app.odd, data: m.data, situacao: "ABERTA", acao: "SUMIU", estado: `fora da lista de abertas da casa e o resultado não veio${foraDoAll ? " (o All lido não chega até ela)" : todasDuel ? " (sem par certo no All)" : ""} — sai do Em apostas (resultado a conferir)`, incluir, escolhivel: true, aviso: null });
        if (incluir) await atualizarLinha(m.id, { fechadaSemResultadoEm: agora });
      }
    }
    if (todasDuel && retrato) {
      const ehDuelAp = (m) => /^duel:(bet|ticket):/.test(m.idExterno ?? "");
      const abertasDuel = () => apostasDaCasa().filter((m) => ehDuelAp(m) && !resDaAposta.has(m.id) && (!m.fechadaSemResultadoEm || m.fechadaSemResultadoEm.getTime() !== agora.getTime()));
      const voltou = async (m) => {
        if (m.fechadaSemResultadoEm) await atualizarLinha(m.id, { fechadaSemResultadoEm: null });
      };
      const lidasDuel = d.apostas.filter((a) => a.idExterno.startsWith("duel:bet:"));
      const jaNaPrevia = new Set(apostas.map((a) => a.idExterno));
      const cartoes = retrato.apostas.filter((x) => /^duel:ticket:\d+$/.test(x.idExterno ?? ""));
      for (const x of cartoes) {
        const ab = abertasDuel();
        if (ab.some((m) => ticketDe(m) === ticketDe(x))) continue;
        const cands = ab.filter((m) => !ticketDe(m) && mesmaDuel(x, m));
        if (cands.length === 1 && cartoes.filter((y) => mesmaDuel(y, cands[0])).length === 1) await guardarTicket(cands[0], x.idExterno);
      }
      for (const x of cartoes) {
        const tk = ticketDe(x);
        const naApp = abertasDuel().filter((m) => ticketDe(m) ? ticketDe(m) === tk : mesmaDuel(x, m));
        if (naApp.length) {
          for (const m of naApp) await voltou(m);
          continue;
        }
        if (lidasDuel.some((a) => mesmaDuel(x, a))) continue;
        const perdidas = apostasDaCasa().filter((m) => {
          if (!ehDuelAp(m) || jaNaPrevia.has(m.idExterno ?? "")) return false;
          const res = resDaAposta.get(m.id);
          return !!res && res.resultado === "RED" && Number(res.valor) === 0 && (ticketDe(m) ? ticketDe(m) === tk : mesmaDuel(x, m));
        });
        const valorX = arred(x.valor);
        const descX = (x.descricao ?? "").trim() || `Duel — Ticket ID ${tk}`;
        const p0 = perdidas[0];
        if (perdidas.length === 1 && (ticketDe(p0) === tk || cartoes.filter((y) => mesmaDuel(y, p0)).length === 1)) {
          const m = p0;
          const incluir = await escolhaG8(m.idExterno, Number(m.valor), m.data, true);
          if (incluir) ra.resultados++;
          else ra.deixadasDeFora++;
          apostas.push({ idExterno: m.idExterno, descricao: (m.descricao ?? "").replace(/^Colar página — /, ""), valor: Number(m.valor), odd: m.odd == null ? null : Number(m.odd), data: m.data, situacao: "ABERTA", acao: "REABRIR", estado: "volta para Em apostas (está na My Bets → Open)", incluir, escolhivel: true, aviso: AVISO_REABRIR, avisoMarcada: true });
          jaNaPrevia.add(m.idExterno);
          if (incluir) {
            await reabrir(m);
            await guardarTicket(m, x.idExterno);
          }
          continue;
        }
        if (perdidas.length >= 1) {
          apostas.push({ idExterno: x.idExterno, descricao: descX, valor: valorX, odd: x.odd ?? null, data: x.data, situacao: "ABERTA", acao: "NADA", estado: "na My Bets → Open e a aposta perdida igual na extensão não tem par único — confira", incluir: false, escolhivel: false, aviso: null });
          ra.confira++;
          continue;
        }
        const t0 = x.data.getTime();
        if (apostasDaCasa().some((m) => m.idExterno === null && !resDaAposta.has(m.id) && !m.fechadaSemResultadoEm && perto(m.valor, valorX, 0.02) && dentro(m.data, t0 - DOIS_DIAS, t0 + 7 * DIA))) {
          apostas.push({ idExterno: x.idExterno, descricao: descX, valor: valorX, odd: x.odd ?? null, data: x.data, situacao: "ABERTA", acao: "NADA", estado: "na My Bets → Open e há aposta à mão aberta de mesmo valor na extensão — confira", incluir: false, escolhivel: false, aviso: null });
          ra.confira++;
          continue;
        }
        if (x.data.getTime() < todasDuel.tabelaDesde.getTime() - DOIS_MIN_MS) {
          const incluir = await escolhaG8(x.idExterno, valorX, x.data, true);
          if (incluir) ra.novas++;
          else ra.deixadasDeFora++;
          apostas.push({ idExterno: x.idExterno, descricao: descX, valor: valorX, odd: x.odd ?? null, data: x.data, situacao: "ABERTA", acao: "APOSTA", estado: "nova (aberta) — só na My Bets → Open (feita antes da tabela Sports lida)", incluir, escolhivel: true, aviso: AVISO_CRIAR, avisoMarcada: true, dataDaAposta: true });
          if (incluir) {
            const nova = novaLinha({ tipo: "APOSTA", valor: dec(valorX), odd: dec(x.odd ?? null, 3), data: x.data, cotacao: dec(cotacao, 6), aplicaNoSaldo, idExterno: x.idExterno, descricao: `Colar página — ${descX} · Ticket ID ${tk}` });
            const ef = efeitoMovimentacao(paraMov(nova), ctxCasa);
            if (ef.saldo !== 0) await aplicarLeitura(tx, casaLinha, ef, "MOVIMENTACAO", nova.id, "APOSTA criada (My Bets → Open)", usuarioId);
          }
          continue;
        }
        apostas.push({ idExterno: x.idExterno, descricao: descX, valor: valorX, odd: x.odd ?? null, data: x.data, situacao: "ABERTA", acao: "NADA", estado: "na My Bets → Open e sem linha na tabela Sports lida — confira", incluir: false, escolhivel: false, aviso: null });
        ra.confira++;
      }
    }
    await gravarAcumuladas();
    let saldo = null;
    if (d.saldo) {
      const movs = [...porIdLinha.values()].map(paraMov);
      const anterior = Number(casa.saldoAtual);
      const novo = arred(d.saldo.valor);
      saldo = { anterior, novo, divergenciaAntes: metricasCasa(movsAntes, anterior, { moeda: casa.moeda }).divergencia, divergenciaDepois: metricasCasa(movs, novo, { moeda: casa.moeda }).divergencia };
      const efeitoTx = arred(itens.filter((i) => i.situacao === "nova" || i.situacao === "pendente na casa" && i.tipo === "SAQUE").reduce((s2, i) => s2 + (i.tipo === "SAQUE" ? -i.valor : i.tipo === "DEPOSITO" && i.statusCasa === "CONCLUIDO" ? i.valor : 0), 0));
      const suspeitaDe = (base2) => leituraSuspeita(Math.max(0, arred(base2)), novo);
      const suspeitaComTx = (base2) => arred(base2) <= 0 || leituraSuspeita(arred(base2), novo);
      const sobraPequena = (base2) => novo === 0 && arred(base2) >= -0.01 && arred(base2) <= Math.max(1, anterior * 0.05);
      const zeroExplicado = novo === 0 && (d.saldoConfirmado === true || sobraPequena(anterior + efeitoApostasDaRodada) || sobraPequena(anterior + efeitoApostasDaRodada + efeitoTx));
      if (d.automatico && !zeroExplicado && suspeitaDe(anterior) && suspeitaDe(anterior + efeitoApostasDaRodada) && suspeitaComTx(anterior + efeitoApostasDaRodada + efeitoTx)) saldo.suspeita = true;
      if (gravar && saldo.suspeita) for (const { mov, motivo } of ordensP2PNoSaldoLido) {
        const aplicada = await tx.movimentacao.update({ where: { id: mov.id }, data: { aplicaNoSaldo: true } });
        await aplicarLeitura(tx, casaLinha, efeitoMovimentacao(paraMov(aplicada), { moeda: casa.moeda }), "MOVIMENTACAO", mov.id, motivo, usuarioId);
      }
      if (gravar && !saldo.suspeita) {
        await tx.casa.update({ where: { id: casa.id }, data: { saldoAtual: novo, ultimaAtualizacao: agora, ultimaLeituraSaldoEm: agora } });
        if (novo !== anterior) {
          await tx.historico.create({ data: { casaId: casa.id, valorAnterior: anterior, valorNovo: novo, diferenca: arred(novo - anterior), tipo: "LEITURA_PAGINA", observacao: `Colar página — ${d.leitor}`, usuarioId: usuarioId ?? null } });
        }
      }
    }
    if (gravar) {
      if (d.leitor !== "universal" && casa.leitor !== d.leitor) await tx.casa.update({ where: { id: casa.id }, data: { leitor: d.leitor } });
      if (casa.arquivada) await arquivarCasas(tx, [casa.id], false, usuarioId);
    }
    for (const it of apostas) it.idExterno = idDaResolvida.get(it.idExterno) ?? it.idExterno;
    return { casa: { id: casa.id, nome: casa.nome, moeda: casa.moeda }, corte, desarquivada: casa.arquivada, saldo, resumo: r, itens, resumoApostas: ra, apostas, ...emApostas ? { emApostas } : {} };
  }
  class Previa extends Error {
    constructor(resultado) {
      super("prévia");
      this.resultado = resultado;
    }
  }
  async function previa(entrada2) {
    recusarTextoDaPagina(entrada2);
    const d = validar2(leituraSchema, entrada2);
    try {
      await transacao(async (tx) => {
        throw new Previa(await processar(tx, d, false));
      });
    } catch (e) {
      if (e instanceof Previa) return e.resultado;
      throw e;
    }
    throw new Error("inalcançável");
  }
  async function confirmar(entrada2, usuarioId) {
    recusarTextoDaPagina(entrada2);
    const d = validar2(leituraSchema, entrada2);
    let cotacao = null;
    if (d.apostas.length) {
      const c = await db.casa.findUnique({ where: { id: d.casaId }, select: { moeda: true } });
      if (c?.moeda === "USD") cotacao = await svc.cotacaoPara("USD", null).catch(() => null);
    }
    let efeito2 = 0;
    if (d.automatico && d.saldo && d.apostasDaRodada.length) {
      efeito2 = await previa({ casaId: d.casaId, leitor: d.leitor, apostas: entrada2.apostasDaRodada }).then((pv) => efeitoNoSaldo(pv.apostas), () => 0);
    }
    const r = await transacao((tx) => processar(tx, { ...d, apostasDaRodada: [] }, true, usuarioId, cotacao, efeito2));
    if (escolherOrigem2()) return { ...r, automatico: void 0 };
    const automatico = await aprovarAutomatico(d.casaId, usuarioId).catch((e) => {
      console.error("Aprovação automática falhou:", e);
      return null;
    });
    if (!automatico) return { ...r, automatico: void 0 };
    const daLeitura = new Set(d.transacoes.map((t) => t.idExterno));
    const novas = automatico.falhas.filter((f) => daLeitura.has(f.idExterno)).length;
    return { ...r, resumo: { ...r.resumo, novas: Math.min(r.resumo.novas, novas) }, automatico };
  }
  async function destinoAutomatico(casaId) {
    if (!origemP2P2()) return "BANCO";
    const casa = await db.casa.findUnique({ where: { id: casaId }, select: { moeda: true, nome: true, origemPadraoId: true } });
    if (!casa || casa.moeda !== "USD" || CASA_MANUAL.p2p.test(casa.nome) || CASA_MANUAL.phantom.test(casa.nome)) return "BANCO";
    if (casa.origemPadraoId && casa.origemPadraoId !== casaId) {
      const o = await db.casa.findFirst({ where: { id: casa.origemPadraoId, arquivada: false }, select: { id: true } });
      if (o) return o.id;
    }
    const p2p = (await db.casa.findMany({ where: { arquivada: false }, select: { id: true, nome: true } })).filter((c) => CASA_MANUAL.p2p.test(c.nome));
    return p2p.length === 1 && p2p[0].id !== casaId ? p2p[0].id : "BANCO";
  }
  async function aprovarAutomatico(casaId, usuarioId) {
    const itens = await db.itemLeitura.findMany({ where: { casaId, estado: "NOVO", statusCasa: "CONCLUIDO" }, orderBy: { data: "asc" } });
    const aprovados = [];
    const ignorados = [];
    const falhas = [];
    if (!itens.length) return { aprovados, ignorados, falhas };
    const cotacao = itens.some((i) => i.moeda === "USD") ? await svc.cotacaoPara("USD", null).catch(() => null) : null;
    const destinoAuto = await destinoAutomatico(casaId);
    for (const it of itens) {
      const valor2 = Number(it.valor);
      const info = { id: it.id, idExterno: it.idExterno, tipo: it.tipo, valor: valor2, moeda: it.moeda, data: it.data };
      const tipos = it.tipo === "DEPOSITO" ? ["DEPOSITO", "TRANSF_ENTRADA"] : ["SAQUE", "TRANSF_SAIDA"];
      const semHora = inicioDoDiaBrasilia(it.data).getTime() === it.data.getTime();
      const duplicado = !semHora && await db.movimentacao.findFirst({ where: { casaId, tipo: { in: [...tipos] }, valor: { gte: arred(valor2 - 0.01), lte: arred(valor2 + 0.01) }, data: { gte: new Date(it.data.getTime() - JANELA_DUPLICADO), lte: new Date(it.data.getTime() + JANELA_DUPLICADO) } }, select: { id: true } });
      if (duplicado) {
        const n2 = await db.itemLeitura.updateMany({ where: { id: it.id, estado: "NOVO" }, data: { estado: "IGNORADO" } });
        if (n2.count) ignorados.push(info);
        continue;
      }
      try {
        if (destinoAuto === "BANCO") await aprovarUm({ id: it.id, destino: "BANCO" }, cotacao, usuarioId);
        else {
          const p2p = await aprovarUm({ id: it.id, destino: destinoAuto }, cotacao, usuarioId, true).then(() => true, (e) => {
            if (!(e instanceof ErroMovimentacao)) throw e;
            return false;
          });
          if (!p2p) await aprovarUm({ id: it.id, destino: "BANCO" }, cotacao, usuarioId);
        }
        aprovados.push(info);
      } catch (e) {
        if (!(e instanceof ErroMovimentacao)) throw e;
        const agoraItem = await db.itemLeitura.findUnique({ where: { id: it.id }, select: { estado: true } });
        if (agoraItem && agoraItem.estado !== "NOVO") continue;
        falhas.push({ ...info, erro: e.message });
      }
    }
    return { aprovados, ignorados, falhas };
  }
  async function roobetCompletas(casaId) {
    const movs = await db.movimentacao.findMany({ where: { tipo: "APOSTA", idExterno: { startsWith: "roobet:betid:" }, ...casaId ? { casaId } : {} }, select: { data: true, valor: true, resultadoDe: { select: { valor: true } } }, orderBy: { data: "desc" }, take: 5e3 });
    return movs.filter((m) => m.resultadoDe).map((m) => `${m.data.toISOString().slice(0, 16)}|${arred(Number(m.resultadoDe.valor) - Number(m.valor)).toFixed(2)}`);
  }
  async function stakePendenteMaisAntiga(casaId, agora = /* @__PURE__ */ new Date()) {
    const m = await db.movimentacao.findFirst({ where: { tipo: "APOSTA", idExterno: { startsWith: "stake:aposta:" }, resultadoDe: { is: null }, fechadaSemResultadoEm: null, data: { lt: new Date(agora.getTime() - 12 * 60 * 60 * 1e3) }, ...casaId ? { casaId } : {} }, select: { data: true }, orderBy: { data: "asc" } });
    return m ? m.data.toISOString() : null;
  }
  async function stakeUltimoResultado(casaIds) {
    const daStake = { idExterno: { startsWith: "stake:aposta:" }, ...casaIds ? { casaId: { in: casaIds } } : {} };
    const [comAposta, porCasa] = await Promise.all([db.movimentacao.groupBy({ by: ["casaId"], where: { tipo: "APOSTA", ...daStake } }), db.movimentacao.groupBy({ by: ["casaId"], where: { tipo: "RESULTADO", fechadaEm: { not: null }, OR: [{ fechadaEmOrigem: null }, { fechadaEmOrigem: "CASA" }], aposta: { is: daStake } }, _max: { fechadaEm: true } })]);
    if (!porCasa.length) return null;
    const ultimo = new Map(porCasa.map((g) => [g.casaId, g._max.fechadaEm]));
    if (comAposta.some((g) => !ultimo.get(g.casaId))) return null;
    const min = Math.min(...porCasa.map((g) => g._max.fechadaEm.getTime()));
    return new Date(min).toISOString();
  }
  async function listarEntrada() {
    const trintaDias = new Date(Date.now() - 30 * DIA);
    const itens = await db.itemLeitura.findMany({ where: { OR: [{ estado: "NOVO" }, { estado: "JA_LANCADO", lidoEm: { gte: trintaDias } }] }, include: { casa: { select: { id: true, nome: true, moeda: true, origemPadraoId: true, ultimaLeituraSaldoEm: true } } }, orderBy: [{ casaId: "asc" }, { data: "asc" }] });
    const cortes = /* @__PURE__ */ new Map();
    for (const casaId of new Set(itens.map((i) => i.casaId))) {
      const c = await db.casa.findUniqueOrThrow({ where: { id: casaId }, select: { id: true, leituraDesde: true } });
      cortes.set(casaId, await corteDaCasa(db, c));
    }
    return itens.map(({ casa, ...i }) => {
      const corte = cortes.get(i.casaId);
      return { ...i, valor: Number(i.valor), casa: { id: casa.id, nome: casa.nome, moeda: casa.moeda, origemPadraoId: casa.origemPadraoId }, jaNoSaldo: refletidoNoSaldo(i, casa.ultimaLeituraSaldoEm), mesmoDiaDoCorte: i.data < corte && i.data.getTime() === inicioDoDiaBrasilia(corte).getTime() };
    });
  }
  async function contarEntrada() {
    return { novos: await db.itemLeitura.count({ where: { estado: "NOVO", statusCasa: "CONCLUIDO" } }) };
  }
  async function aprovarUm(pedido, cotacaoAtual, usuarioId, auto = false) {
    return transacao(async (tx) => {
      const reservado = await tx.$executeRaw`UPDATE "ItemLeitura" SET estado = 'APROVADO', "atualizadoEm" = now() WHERE id = ${pedido.id} AND estado = 'NOVO' AND "statusCasa" = 'CONCLUIDO'`;
      if (reservado === 0) {
        const it = await tx.itemLeitura.findUnique({ where: { id: pedido.id }, select: { estado: true, statusCasa: true } });
        if (!it) throw new ErroMovimentacao(404, "Item não encontrado.");
        if (it.estado === "NOVO" && it.statusCasa === "PENDENTE") throw new ErroMovimentacao(409, "Ainda pendente na casa: cole a página de novo quando concluir.");
        throw new ErroMovimentacao(409, "Este item já foi aprovado ou ignorado.");
      }
      const item = await tx.itemLeitura.findUniqueOrThrow({ where: { id: pedido.id } });
      const valor2 = Number(item.valor);
      const casas = await svc.bloquearCasas(tx, pedido.destino === "BANCO" ? [item.casaId] : [item.casaId, pedido.destino]);
      const casa = casas.get(item.casaId);
      const casaInfo = await tx.casa.findUniqueOrThrow({ where: { id: item.casaId }, select: { ultimaLeituraSaldoEm: true } });
      const jaNoSaldo = refletidoNoSaldo(item, casaInfo.ultimaLeituraSaldoEm);
      let movimentacaoId;
      if (pedido.destino === "BANCO") {
        let cotacao = null;
        if (casa.moeda === "USD") {
          cotacao = pedido.valorBrl != null ? Number((pedido.valorBrl / valor2).toFixed(6)) : pedido.cotacao ?? cotacaoAtual;
          if (cotacao == null) throw new ErroMovimentacao(503, "Cotação do dólar indisponível. Informe a cotação.");
        }
        const mov = await tx.movimentacao.create({ data: { casaId: casa.id, tipo: item.tipo, valor: valor2, data: item.data, cotacao, atualizaBanco: true, aplicaNoSaldo: !jaNoSaldo, idExterno: item.idExterno, descricao: "Colar página", ...item.tipo === "SAQUE" ? { statusSaque: "SOLICITADO" } : {} } });
        const ef = efeitoMovimentacao(paraMov(mov), { moeda: casa.moeda });
        await aplicarLeitura(tx, casa, ef, "MOVIMENTACAO", mov.id, `${item.tipo} aprovado (Colar página)`, usuarioId);
        movimentacaoId = mov.id;
      } else if (auto && casas.get(pedido.destino) && pedido.destino !== casa.id && ordemCarteira(casas.get(pedido.destino).nome) != null) {
        const cotacao = casa.moeda === "USD" ? pedido.cotacao ?? cotacaoAtual : null;
        const mov = await tx.movimentacao.create({ data: { casaId: casa.id, tipo: item.tipo === "DEPOSITO" ? "TRANSF_ENTRADA" : "TRANSF_SAIDA", valor: valor2, data: item.data, cotacao, aplicaNoSaldo: !jaNoSaldo, idExterno: item.idExterno, descricao: "Colar página" } });
        await aplicarLeitura(tx, casa, efeitoMovimentacao(paraMov(mov), { moeda: casa.moeda }), "MOVIMENTACAO", mov.id, item.tipo === "DEPOSITO" ? "Recebido de carteira" : "Enviado para carteira", usuarioId);
        movimentacaoId = mov.id;
      } else {
        const outra = casas.get(pedido.destino);
        if (!outra || outra.id === casa.id) throw new ErroMovimentacao(400, "Escolha outra casa para a transferência.");
        const outraInfo = await tx.casa.findUniqueOrThrow({ where: { id: outra.id }, select: { ultimaLeituraSaldoEm: true } });
        const momentoOutra = item.tipo === "DEPOSITO" ? item.data : item.concluidoEm ?? item.data;
        const outraJaNoSaldo = !!outraInfo.ultimaLeituraSaldoEm && outraInfo.ultimaLeituraSaldoEm >= momentoOutra;
        const precisaCotacao = casa.moeda === "USD" || outra.moeda === "USD";
        const cotacao = precisaCotacao ? pedido.cotacao ?? cotacaoAtual : null;
        if (precisaCotacao && cotacao == null) throw new ErroMovimentacao(503, "Cotação do dólar indisponível. Informe a cotação.");
        const naOutra = outra.moeda === casa.moeda ? valor2 : casa.moeda === "USD" ? arred(valor2 * cotacao) : arred(valor2 / cotacao);
        const deposito = item.tipo === "DEPOSITO";
        const r = await svc.criarTransferenciaTx(tx, { origemId: deposito ? outra.id : casa.id, destinoId: deposito ? casa.id : outra.id, valorOrigem: deposito ? naOutra : valor2, valorDestino: deposito ? valor2 : naOutra, cotacao, data: item.data, descricao: "Colar página" }, cotacao, usuarioId, { idExterno: { casaId: casa.id, valor: item.idExterno }, aplicaNoSaldoOrigem: !(deposito ? outraJaNoSaldo : jaNoSaldo), aplicaNoSaldoDestino: !(deposito ? jaNoSaldo : outraJaNoSaldo) });
        movimentacaoId = deposito ? r.entrada.id : r.saida.id;
      }
      await tx.itemLeitura.update({ where: { id: item.id }, data: { movimentacaoId } });
      if (!auto) await tx.casa.update({ where: { id: casa.id }, data: { origemPadraoId: pedido.destino === "BANCO" ? null : pedido.destino } });
      return { id: item.id, ok: true, movimentacaoId, jaNoSaldo };
    });
  }
  async function aprovar(entrada2, usuarioId) {
    const d = validar2(aprovarSchema, entrada2);
    let cotacao = null;
    const usd = await db.itemLeitura.count({ where: { id: { in: d.itens.map((i) => i.id) }, moeda: "USD" } });
    if (usd > 0 || d.itens.some((i) => i.destino !== "BANCO")) {
      cotacao = await svc.cotacaoPara("USD", null).catch(() => null);
    }
    const resultados = [];
    for (const pedido of d.itens) {
      try {
        resultados.push(await aprovarUm(pedido, cotacao, usuarioId));
      } catch (e) {
        if (!(e instanceof ErroMovimentacao)) throw e;
        resultados.push({ id: pedido.id, ok: false, erro: e.message });
      }
    }
    return { aprovados: resultados.filter((r) => r.ok).length, resultados };
  }
  async function ignorar(id) {
    const n2 = await db.itemLeitura.updateMany({ where: { id, estado: "NOVO" }, data: { estado: "IGNORADO" } });
    if (n2.count === 0) throw new ErroMovimentacao(409, "Item não encontrado ou já tratado.");
    return { ok: true };
  }
  async function desfazerCasamento(id) {
    return transacao(async (tx) => {
      const item = await tx.itemLeitura.findUnique({ where: { id } });
      if (!item || item.estado !== "JA_LANCADO") throw new ErroMovimentacao(409, "Item não está marcado como já lançado.");
      if (item.movimentacaoId) {
        await tx.movimentacao.updateMany({ where: { id: item.movimentacaoId, idExterno: item.idExterno }, data: { idExterno: null } });
      }
      await tx.itemLeitura.update({ where: { id }, data: { estado: "NOVO", movimentacaoId: null } });
      return { ok: true };
    });
  }
  return { previa, confirmar, listarEntrada, contarEntrada, aprovar, ignorar, desfazerCasamento, roobetCompletas, stakePendenteMaisAntiga, stakeUltimoResultado };
}
init_define_process_env();
var criarServicoPolymarket = () => null;
var servicoMovimentacoes = criarServicoMovimentacoes({ db: prisma, cotacaoAtual: async () => (await obterCotacao())?.valor ?? null });
async function usuarioAtual() {
  return (await getSession())?.userId;
}
async function lerJson(req) {
  const texto2 = await req.text();
  if (!texto2.trim()) return {};
  try {
    return JSON.parse(texto2);
  } catch {
    throw new ErroMovimentacao(400, "JSON inválido.");
  }
}
async function responder(fn, status = 200) {
  try {
    return NextResponse.json(await fn(), { status });
  } catch (e) {
    if (e instanceof ErroMovimentacao) return NextResponse.json({ error: e.message }, { status: e.status });
    console.error(e);
    const r = respostaDoErro(e);
    return NextResponse.json({ error: r.error }, { status: r.status });
  }
}
var servicoLeituras = criarServicoLeituras({ db: prisma, svc: servicoMovimentacoes });
var servicoPolymarket = criarServicoPolymarket({ db: prisma, lei: servicoLeituras });
var dynamic2 = "force-dynamic";
async function GET2() {
  return NextResponse.json({ valores: await lerManuais(prisma) });
}
var valor = external_exports.number().finite().min(0).max(1e9).optional();
var corpo = external_exports.object({ banco: valor, phantom: valor, p2p: valor, iguais: external_exports.array(external_exports.enum(["banco", "phantom", "p2p"])).max(3).optional() }).strict();
async function POST(req) {
  const p = corpo.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Respostas inválidas." }, { status: 400 });
  try {
    return NextResponse.json({ valores: await gravarManuais(prisma, { banco: p.data.banco, phantom: p.data.phantom, p2p: p.data.p2p }, /* @__PURE__ */ new Date(), await usuarioAtual(), p.data.iguais ?? []) });
  } catch (e) {
    if (e instanceof ErroManual) return NextResponse.json({ error: e.message }, { status: 422 });
    throw e;
  }
}
var route_exports3 = {};
__export(route_exports3, { GET: () => GET3, POST: () => POST2, dynamic: () => dynamic3 });
init_define_process_env();
init_define_process_env();
var TIPO_TEMPOS = "tempos-extensao";
var MAX_TEMPOS = 200;
var nome = external_exports.string().trim().min(1).max(80);
var ms = external_exports.number().int().nonnegative().max(36e5);
var temposSchema = external_exports.object({ botao: external_exports.enum(["atualizar", "planilhar", "corrigir", "gravar", "casa"]), rapido: external_exports.boolean(), semAba: external_exports.boolean().optional(), versao: external_exports.string().trim().max(20).optional(), totalMs: ms, etapas: external_exports.array(external_exports.object({ nome, ms }).strict()).max(60) }).strict();
function textoDosTempos(corpo9) {
  const p = temposSchema.safeParse(corpo9);
  return p.success ? JSON.stringify(p.data) : null;
}
var dynamic3 = "force-dynamic";
async function POST2(req) {
  const texto2 = textoDosTempos(await req.json().catch(() => null));
  if (!texto2) return NextResponse.json({ error: "Tempos inválidos." }, { status: 400 });
  await prisma.backup.create({ data: { tipo: TIPO_TEMPOS, arquivoUrl: texto2 } });
  const velhos = await prisma.backup.findMany({ where: { tipo: TIPO_TEMPOS }, orderBy: { criadoEm: "desc" }, skip: MAX_TEMPOS, select: { id: true } });
  if (velhos.length) await prisma.backup.deleteMany({ where: { id: { in: velhos.map((v) => v.id) } } });
  return NextResponse.json({ ok: true }, { status: 201 });
}
async function GET3() {
  const l = await prisma.backup.findMany({ where: { tipo: TIPO_TEMPOS }, orderBy: { criadoEm: "desc" }, take: 50 });
  return NextResponse.json({ tempos: l.map((x) => ({ em: x.criadoEm, ...JSON.parse(x.arquivoUrl ?? "{}") })) });
}
var route_exports4 = {};
__export(route_exports4, { POST: () => POST3, maxDuration: () => maxDuration });
init_define_process_env();
async function POST3(req) {
  return responder(async () => servicoLeituras.confirmar(await lerJson(req), await usuarioAtual()));
}
var maxDuration = 60;
var route_exports5 = {};
__export(route_exports5, { POST: () => POST4, maxDuration: () => maxDuration2 });
init_define_process_env();
async function POST4(req) {
  return responder(async () => {
    const corpo9 = await lerJson(req);
    return comRetentativa(() => servicoLeituras.previa(corpo9));
  });
}
var maxDuration2 = 60;
var route_exports6 = {};
__export(route_exports6, { GET: () => GET4, dynamic: () => dynamic4 });
init_define_process_env();
init_define_process_env();
function desdeIncremental(desdeFiltros, ultimoResultado, ligada2 = true) {
  const f = Date.parse(desdeFiltros ?? "");
  if (!Number.isFinite(f)) return null;
  const u = Date.parse(ultimoResultado ?? "");
  if (!ligada2 || !Number.isFinite(u) || u <= f) return desdeFiltros;
  return new Date(u).toISOString();
}
var dynamic4 = "force-dynamic";
async function GET4() {
  return responder(async () => {
    const ligada2 = leituraIncremental();
    const [maisAntiga, filtros, ultimo, ps, stakes] = await Promise.all([servicoLeituras.stakePendenteMaisAntiga(), stakeDesdeNosFiltros(prisma), ligada2 ? servicoLeituras.stakeUltimoResultado() : null, ultimaLeituraProstake(prisma).catch(() => null), prisma.casa.findMany({ where: { leitor: "stake", arquivada: false }, select: { nome: true } }).catch(() => [])]);
    const planilha = stakeSoNaPlanilhaMaisAntiga(ps?.relatorio, stakes.map((c) => c.nome));
    return { maisAntiga, desde: desdeIncremental(filtros, ultimo, ligada2), ...ligada2 ? { desdeFiltros: filtros } : {}, ...planilha ? { planilha } : {} };
  });
}
var route_exports7 = {};
__export(route_exports7, { GET: () => GET5, dynamic: () => dynamic5 });
init_define_process_env();
var dynamic5 = "force-dynamic";
async function GET5() {
  return responder(async () => ({ chaves: await servicoLeituras.roobetCompletas() }));
}
var route_exports8 = {};
__export(route_exports8, { POST: () => POST5, dynamic: () => dynamic6 });
init_define_process_env();
init_define_process_env();
var TIPO_REGISTRO = "leitura-planilhador";
var MAX_REGISTROS = 300;
var s = (n2) => external_exports.string().max(n2);
var registroSchema = external_exports.object({ botao: external_exports.enum(["planilhar", "corrigir", "atualizar"]), rapido: external_exports.boolean(), versao: s(20), lote: s(120), lidaEm: external_exports.string().datetime({ offset: true }), casas: external_exports.array(external_exports.object({ casaId: s(40).nullable(), host: s(80), leitor: s(30), apostas: external_exports.number().int().nonnegative(), ids: external_exports.array(s(140)).max(1500), avisos: external_exports.array(s(300)).max(10), falhas: external_exports.array(s(300)).max(10).optional() })).max(20), paginas: external_exports.array(external_exports.object({ host: s(80), aba: s(40).nullable(), lidaEm: s(30), texto: external_exports.number().int().nonnegative(), rede: external_exports.record(s(80), external_exports.number().int().nonnegative()), espera: external_exports.object({ respostas: external_exports.number().int(), ms: external_exports.number().nonnegative(), desfecho: s(20) }).optional(), problema: s(300).optional(), saldoEspera: external_exports.object({ estado: s(20), ms: external_exports.number().nonnegative(), recarregou: external_exports.boolean() }).optional(), aviso: s(300).optional(), soAmostra: external_exports.boolean().optional(), definido: external_exports.object({ paginas: external_exports.number().int().nonnegative(), motivo: s(20), alvo: s(30), direta: s(300) }).optional(), resolvidas: external_exports.object({ abertas: external_exports.number().int().nonnegative(), cartoes: external_exports.number().int().nonnegative(), diag: s(300) }).optional() })).max(40), tempos: s(1500), prostake: external_exports.object({ ok: external_exports.boolean(), problema: s(300).optional(), canal: s(20) }).nullable() });
function registroValido(corpo9) {
  const p = registroSchema.safeParse(corpo9);
  return p.success ? p.data : null;
}
async function guardarRegistro(db, registro, resultado) {
  try {
    const d = db;
    await d.backup.create({ data: { tipo: TIPO_REGISTRO, arquivoUrl: JSON.stringify({ ...registro, ...resultado ? { resultado } : {} }) } });
    const velhos = await d.backup.findMany({ where: { tipo: TIPO_REGISTRO }, orderBy: { criadoEm: "desc" }, skip: MAX_REGISTROS, select: { id: true } });
    if (velhos.length) await d.backup.deleteMany({ where: { id: { in: velhos.map((v) => v.id) } } });
    return true;
  } catch {
    return false;
  }
}
function resultadoDaPrevia(r) {
  return { novas: r.novas.map((x) => x.id), corrigir: r.corrigir.map((x) => x.id), duvidas: r.duvidas.map((x) => x.id), perguntas: r.perguntas.map((x) => x.id), fora: r.fora.length, jaNaPlanilha: r.jaNaPlanilha, antesDoInicio: r.antesDoInicio, avisos: r.avisos.slice(0, 20).map((a) => a.slice(0, 300)) };
}
var TIPO_CONFERENCIA = "conferencia-gravar";
async function guardarConferencia(db, itens, semAba) {
  try {
    const d = db;
    await d.backup.create({ data: { tipo: TIPO_CONFERENCIA, arquivoUrl: JSON.stringify({ semAba: semAba === true, itens: itens.slice(0, 200).map((i) => ({ ok: i.ok, texto: String(i.texto).slice(0, 300) })) }) } });
    const velhos = await d.backup.findMany({ where: { tipo: TIPO_CONFERENCIA }, orderBy: { criadoEm: "desc" }, skip: MAX_REGISTROS, select: { id: true } });
    if (velhos.length) await d.backup.deleteMany({ where: { id: { in: velhos.map((v) => v.id) } } });
  } catch {
  }
}
var dynamic6 = "force-dynamic";
async function POST5(req) {
  const corpo9 = await req.json().catch(() => null);
  const registro = registroValido(corpo9?.registro);
  if (!registro) return NextResponse.json({ error: "Registro inválido." }, { status: 400 });
  const ok = await guardarRegistro(prisma, registro);
  return NextResponse.json({ ok });
}
var route_exports9 = {};
__export(route_exports9, { GET: () => GET6, POST: () => POST6, dynamic: () => dynamic7 });
init_define_process_env();
var dynamic7 = "force-dynamic";
async function cotacaoObrigatoria() {
  const temUsd = await prisma.casa.count({ where: { moeda: "USD" } }) > 0;
  if (!temUsd) return { valor: null };
  const c = await obterCotacao();
  if (!c) return NextResponse.json({ error: "Cotação do dólar indisponível: tente de novo em instantes." }, { status: 503 });
  return { valor: c.valor };
}
function resposta(r, cotacao, snapshot, refeitas = 0) {
  return { snapshot: snapshot ?? null, refeitas, cotacao, patrimonioTotal: r.globais.patrimonioTotal, saldoBanco: r.saldoBanco, resumo: resumoFechamento(r.casas), casas: r.casas };
}
async function GET6() {
  try {
    const cot = await cotacaoObrigatoria();
    if (cot instanceof Response) return cot;
    const r = await calcularFechamento(prisma, cot.valor, null);
    return NextResponse.json(resposta(r, cot.valor));
  } catch (e) {
    return jsonDoErro(e, "Erro ao montar o fechamento");
  }
}
var corpo2 = external_exports.object({ conferidas: external_exports.array(external_exports.string()).max(500).optional(), perfil: external_exports.string().max(60).optional() });
async function POST6(req) {
  const parsed = corpo2.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  try {
    const cot = await cotacaoObrigatoria();
    if (cot instanceof Response) return cot;
    const r = await gravarFechamento(prisma, cot.valor, parsed.data.conferidas ?? null, /* @__PURE__ */ new Date(), parsed.data.perfil);
    return NextResponse.json(resposta(r, cot.valor, r.snapshot, r.refeitas), { status: 201 });
  } catch (e) {
    if (e instanceof FotoRepetida) return NextResponse.json({ error: e.message }, { status: 409 });
    return jsonDoErro(e, "Erro ao gravar o fechamento");
  }
}
var route_exports10 = {};
__export(route_exports10, { GET: () => GET7, PATCH: () => PATCH, POST: () => POST7, PUT: () => PUT, dynamic: () => dynamic8, maxDuration: () => maxDuration3 });
init_define_process_env();
var dynamic8 = "force-dynamic";
var maxDuration3 = 60;
async function GET7() {
  try {
    const db = memoConfig(prisma);
    const [ultima2, escolhidas, planilhar3, filtros] = await Promise.all([ultimaLeituraProstake(db), planilhasEscolhidas(db), planilhasPlanilhar(db), filtrosParaTela(db)]);
    return NextResponse.json({ ultima: ultima2, escolhidas, planilhar: planilhar3, filtros });
  } catch (e) {
    return jsonDoErro(e, "Erro ao ler a conferência do ProStake");
  }
}
var corpo3 = external_exports.object({ respostas: external_exports.array(external_exports.object({ operacao: external_exports.string().max(60), corpo: external_exports.unknown().optional(), falhou: external_exports.boolean().optional() })).max(50), naoLidas: external_exports.array(external_exports.string().max(80)).max(50).optional() });
async function POST7(req) {
  const p = corpo3.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Leitura do ProStake inválida." }, { status: 400 });
  try {
    const cotacao = await cotacaoSeNecessario(prisma, obterCotacao).catch(() => null);
    return NextResponse.json(await conferirLeituraProstake(prisma, p.data.respostas, /* @__PURE__ */ new Date(), cotacao?.valor ?? null, void 0, void 0, p.data.naoLidas), { status: 201 });
  } catch (e) {
    if (e instanceof FalhaLeitura) return NextResponse.json({ error: e.message }, { status: 422 });
    throw e;
  }
}
async function PATCH(req) {
  const p = external_exports.object({ planilhas: external_exports.array(external_exports.string().trim().min(1).max(80)).min(1).max(10) }).safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Escolha pelo menos uma planilha." }, { status: 400 });
  try {
    const r = await salvarPlanilhas(prisma, { conferir: p.data.planilhas });
    return NextResponse.json({ ok: true, escolhidas: r.conferir });
  } catch (e) {
    if (e instanceof ErroEscolha) return NextResponse.json({ error: e.message }, { status: 400 });
    throw e;
  }
}
var iso2 = external_exports.string().datetime().refine((v) => v >= "2020-01-01" && v < "2100-01-01", "Data fora da faixa.");
var filtro = external_exports.object({ planilha: external_exports.string().trim().min(1).max(80), desde: iso2.optional(), casas: external_exports.record(external_exports.string().min(1).max(40), external_exports.object({ incluida: external_exports.boolean().optional(), desde: iso2.nullable().optional() })).refine((o) => Object.keys(o).length <= 50).optional() });
async function PUT(req) {
  const p = filtro.safeParse(await req.json().catch(() => null));
  if (!p.success || !p.data.desde && !p.data.casas) return NextResponse.json({ error: "Filtro inválido." }, { status: 400 });
  try {
    await salvarFiltroPlanilha(prisma, p.data.planilha, { desde: p.data.desde, casas: p.data.casas });
  } catch (e) {
    if (e instanceof ErroFiltro) return NextResponse.json({ error: e.message }, { status: 400 });
    throw e;
  }
  const cotacao = await cotacaoSeNecessario(prisma, obterCotacao).catch(() => null);
  const refeita = await refazerConferencia(prisma, /* @__PURE__ */ new Date(), cotacao?.valor ?? null).catch((e) => e instanceof FalhaLeitura ? null : Promise.reject(e));
  return NextResponse.json({ ok: true, refeita: !!refeita, relatorio: refeita?.relatorio ?? null, filtros: await filtrosParaTela(prisma) });
}
var route_exports11 = {};
__export(route_exports11, { POST: () => POST8, dynamic: () => dynamic9 });
init_define_process_env();
var dynamic9 = "force-dynamic";
var corpo4 = external_exports.object({ id: external_exports.string().trim().min(1).max(80), outra: external_exports.boolean().default(true) });
async function POST8(req) {
  const p = corpo4.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Aposta inválida." }, { status: 400 });
  try {
    await marcarOutraConta(prisma, p.data.id, p.data.outra);
  } catch (e) {
    if (e instanceof ErroFiltro) return NextResponse.json({ error: e.message }, { status: 400 });
    throw e;
  }
  const cotacao = await cotacaoSeNecessario(prisma, obterCotacao).catch(() => null);
  const refeita = await refazerConferencia(prisma, /* @__PURE__ */ new Date(), cotacao?.valor ?? null).catch((e) => e instanceof FalhaLeitura ? null : Promise.reject(e));
  return NextResponse.json({ ok: true, refeita: !!refeita, relatorio: refeita?.relatorio ?? null });
}
var route_exports12 = {};
__export(route_exports12, { POST: () => POST9, dynamic: () => dynamic10, maxDuration: () => maxDuration4 });
init_define_process_env();
init_define_process_env();
init_define_process_env();
init_define_process_env();
var TIPSTER = "Banca";
var r22 = (x) => Math.round(x * 100) / 100;
function tresCasas(txt2) {
  const neg = txt2.startsWith("-");
  const [i, d = ""] = txt2.replace("-", "").split(".");
  const d4 = (d + "0000").slice(0, 4);
  let v = Number(i) * 1e3 + Number(d4.slice(0, 3));
  if (Number(d4[3]) >= 5) v += 1;
  return (neg ? -v : v) / 1e3;
}
var unidades = (valor2, unidade) => tresCasas((valor2 / unidade).toFixed(4));
function valorDaUnidade(p) {
  if (p.unidade != null && p.unidade > 0) return p.unidade;
  if (p.percentual != null && p.percentual > 0 && p.inicial != null && p.inicial > 0) return p.inicial * p.percentual / 100;
  return null;
}
function normalizarComoSite(s2) {
  return s2.trim().replace(/\s+/g, " ").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
}
var ESPORTES = [[/^(american football|futebol americano)$/, "Futebol Americano"], [/^(soccer|football|futebol)$/, "Futebol"], [/^(basketball|basquetebol|basquete)$/, "Basquete"], [/^(volleyball|voleibol|volei)$/, "Volei"], [/^(ice hockey|hockey|hoquei no gelo|hoquei)$/, "Hoquei No Gelo"], [/^(tennis|tenis)$/, "Tenis"], [/^(handball|andebol|handebol)$/, "Handebol"], [/^(baseball|beisebol|basebol)$/, "Beisebol"], [/^(table tennis|ping pong|tenis de mesa)$/, "Tenis De Mesa"], [/^(boxing|boxe)$/, "Boxe"], [/^(esports?|e sports?|counter strike.*|cs ?2|cs go|dota ?2|league of legends|lol|valorant|rainbow six.*|starcraft.*|king of glory|mobile legends.*|rocket league|call of duty.*|overwatch.*|ecricket|efootball|ebasketball|fifa|e soccer|esoccer)$/, "Esports"]];
function esporteProstake(daCasa) {
  if (!daCasa || !daCasa.trim()) return null;
  const n2 = daCasa.trim().normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[-_]+/g, " ").replace(/\s+/g, " ");
  for (const [re, nome2] of ESPORTES) if (re.test(n2)) return nome2;
  return normalizarComoSite(n2);
}
var JUNTA = { stake: ": ", betby: " ", "1win": ", ", oddsturbo: ": " };
var mercadoProstake = (leitor, mercado, selecao) => leitor === "oddsturbo" && mercado.trim() === selecao.trim() ? selecao.trim() : mercado.trim() && selecao.trim() ? `${mercado.trim()}${JUNTA[leitor]}${selecao.trim()}` : (mercado || selecao).trim();
var eventoProstake = (d) => d.times ? `${d.times[0].trim()} vs ${d.times[1].trim()}` : d.jogo.trim();
var casaProstake = (nome2) => nome2.replace(/\s*\(.*\)\s*$/, "").trim();
function resultadoProstake(e, odd) {
  const v = e.valor;
  const freebet = e.planilhar?.freebet === true;
  if (e.aberta) return freebet ? { fora: "FREEBET_ABERTA", texto: "freebet ainda aberta: só vai para a planilha se ganhar" } : { ok: { result: "pending", profitLoss: 0, betAmount: v, notes: "" } };
  const ret = e.retorno ?? null;
  if (freebet) {
    if (e.resultado !== "GREEN") return { fora: "FREEBET_NAO_GREEN", texto: "freebet que não ganhou: não vai para a planilha" };
    return { ok: { result: "green", profitLoss: r22(v * (odd - 1)), betAmount: v, notes: "Freebet" } };
  }
  const meia = e.planilhar?.meia;
  if (meia === "MEIO_GREEN") return { ok: { result: "half_green", profitLoss: r22(v * (odd - 1) / 2), betAmount: v, notes: "" } };
  if (meia === "MEIO_RED") return { ok: { result: "half_red", profitLoss: r22(-v / 2), betAmount: v, notes: "" } };
  switch (e.resultado) {
    case "RED":
      return { ok: { result: "red", profitLoss: r22(-v), betAmount: v, notes: "" } };
    case "VOID":
      return { ok: { result: "void", profitLoss: 0, betAmount: v, notes: "" } };
    case "GREEN": {
      const arredOdd = String(e.id ?? "").startsWith("oddsturbo:") ? v * 5e-3 + 0.01 : 0;
      if (ret != null && !oddTruncadaVelvetspin(e, v, odd) && Math.abs(ret - v * odd) > Math.max(0.02, v * odd * 2e-3, arredOdd)) {
        return { fora: "RESULTADO_ESTRANHO", texto: `ganha, mas a casa pagou ${ret.toFixed(2)} e a odd ${odd} daria ${(v * odd).toFixed(2)}` };
      }
      return { ok: { result: "green", profitLoss: r22(v * (odd - 1)), betAmount: v, notes: "" } };
    }
    case "CASHOUT": {
      if (ret == null) return { fora: "RESULTADO_ESTRANHO", texto: "cashout sem o valor recebido" };
      const lucro = r22(ret - v);
      if (Math.abs(lucro) < 5e-3) return { fora: "CASHOUT_DEVOLVIDO", texto: "cashout pelo mesmo valor (aposta desfeita): nada a planilhar" };
      return { ok: { result: "cashout", profitLoss: lucro, betAmount: Math.abs(lucro), notes: "" } };
    }
    default:
      return { fora: "RESULTADO_ESTRANHO", texto: "encerrada sem resultado" };
  }
}
var esporteAConfirmar = (e) => !esporteProstake(e.planilhar?.esporte ?? null) && !!esporteProstake(e.planilhar?.esporteSugerido ?? null);
function oddTruncadaVelvetspin(e, v, odd) {
  const ret = e.retorno ?? null;
  return String(e.id ?? "").startsWith("velvetspin:") && !e.aberta && e.resultado === "GREEN" && ret != null && v > 0 && ret >= v * odd - 0.01 && ret <= v * (odd + 0.01) + 0.01;
}
function montarLinha(e, planilha, op) {
  const d = e.planilhar;
  if (!d) return { fora: "SEM_DADOS", texto: "a casa não mandou os dados do jogo (leia a casa de novo)" };
  if (d.naoReconhecido) return { fora: "MERCADO_NAO_RECONHECIDO", texto: `mercado não reconhecido (a casa mostrou: ${d.naoReconhecido}): planilhar à mão` };
  if (d.multipla) return { fora: "MULTIPLA", texto: "múltipla: planilhar à mão" };
  if (e.leitor === "oddsturbo" && (d.inicioEstimado || !d.times)) return { fora: "SEM_DADOS", texto: 'a OddsTurbo não mostrou o jogo, a data e o tipo de mercado desta aposta (aba "Em Aberto" de Minhas apostas não lida): leia a casa de novo' };
  if (d.inicioEstimado && !d.inicio) return { fora: "SEM_DADOS", texto: "a casa não mostra a hora do jogo e a extensão ainda não guardou esta aposta: Confirmar o Atualizar tudo (com ela marcada) antes de planilhar" };
  const odd = d.odd != null && d.odd > 1.001 ? tresCasas(d.odd.toFixed(4)) : null;
  const inicio = d.inicio && Number.isFinite(Date.parse(d.inicio)) ? new Date(d.inicio) : null;
  const esporte = esporteProstake(d.esporte) ?? esporteProstake(d.esporteSugerido ?? null);
  if (inicio && inicio.getTime() < op.desde) return { fora: "ANTES_DO_INICIO", texto: "jogo antes do início do planilhador" };
  if (!odd || !inicio || !esporte || !d.jogo.trim() || !d.mercado.trim() || !d.selecao.trim()) {
    const falta = [!odd && "odd", !inicio && "início do jogo", !esporte && "esporte", (!d.jogo.trim() || !d.mercado.trim() || !d.selecao.trim()) && "jogo/mercado/seleção"].filter(Boolean).join(", ");
    return { fora: "SEM_DADOS", texto: `a casa não mandou: ${falta}` };
  }
  if (inicio.getTime() < op.desde) return { fora: "ANTES_DO_INICIO", texto: "jogo antes do início do planilhador" };
  if (!planilha || planilha.moeda !== e.moeda) return { fora: "SEM_PLANILHA", texto: `nenhuma planilha marcada para ${e.moeda === "BRL" ? "R$" : "US$"}` };
  const unidade = valorDaUnidade(planilha);
  if (!unidade) return { fora: "SEM_PLANILHA", texto: `a planilha "${planilha.nome}" não tem o valor da unidade` };
  const r = resultadoProstake(e, odd);
  if ("fora" in r) return { fora: r.fora, texto: r.texto };
  if (r.ok.result === "cashout") return { fora: "CASHOUT", texto: "aposta com cash out: não vai pelo Planilhar, lance à mão no ProStake se quiser" };
  return { linha: { bankrollId: planilha.id, betDate: inicio.toISOString(), bookmaker: normalizarComoSite(casaProstake(e.casa)), eventName: eventoProstake(d), market: mercadoProstake(e.leitor, d.mercado, d.selecao), sport: esporte, tipster: TIPSTER, unitsBet: unidades(r.ok.betAmount, unidade), betAmount: r22(r.ok.betAmount), odds: odd, result: r.ok.result, profitLoss: r.ok.profitLoss, commission: 0, currency: planilha.moeda === "BRL" ? "BRL" : "USDC", notes: r.ok.notes } };
}
function paraConferencia(e, casaId) {
  const d = e.planilhar;
  if (!d?.inicio) return null;
  return { id: e.id, casaId, ...d.multipla ? { multipla: true } : {}, ...e.leitor === "oddsturbo" && (d.inicioEstimado || !d.times) ? { semJogo: true } : {}, ...e.leitor === "oddsturbo" && !d.inicioEstimado && d.times && d.selecao ? { selecaoCasa: d.selecao } : {}, descricao: d.multipla ? "Múltipla" : `${d.times ? d.times.join(" x ") : d.jogo} — ${d.mercado}: ${d.selecao}`, valor: e.valor, odd: d.odd, freebet: d.freebet === true, data: new Date(d.inicio), resultado: e.aberta ? null : e.resultado ?? null, retorno: e.aberta ? null : e.retorno ?? null };
}
function planilhar(entradas, linhasPlanilha, planilhaDe, op) {
  const novas = [];
  const respondidas = [];
  const perguntar = (q, linha2) => {
    const r = op.respostas?.[q.entrada.id];
    if (r === "outra") novas.push({ entrada: q.entrada, linha: linha2 });
    else if (r === "mesma") respondidas.push(q);
    else perguntas.push(q);
  };
  const fora2 = [];
  const perguntas = [];
  const jaNaPlanilha = [];
  const porCasa = /* @__PURE__ */ new Map();
  for (const e of entradas) {
    const k = casaProstake(e.casa).toLowerCase();
    (porCasa.get(k) ?? porCasa.set(k, []).get(k)).push(e);
  }
  for (const [casa, lista2] of porCasa) {
    const doPs = linhasPlanilha.filter((p) => casaProstake(p.casa).toLowerCase() === casa && !p.ajuste && !p.bonus);
    const conv = lista2.map((e) => paraConferencia(e, casa)).filter((x) => !!x);
    const { par, sobras, usadas } = casarApostas(conv, doPs, () => casa, () => true);
    for (const e of lista2) {
      const px = par.get(e.id);
      if (px) {
        jaNaPlanilha.push({ entrada: e, linha: px });
        continue;
      }
      const m = montarLinha(e, planilhaDe(e), op);
      if (m.fora) {
        fora2.push({ entrada: e, motivo: m.fora, texto: m.texto });
        continue;
      }
      const cand = sobras.filter((s2) => s2.ap.id === e.id).map((s2) => s2.px);
      if (cand.length) {
        perguntar({ entrada: e, candidatas: cand, texto: `Esta aposta (${m.linha.eventName}, ${m.linha.market}) já está na planilha como ${cand.map((c) => `"${c.evento}, ${c.mercado}"`).join(" ou ")}?` }, m.linha);
        continue;
      }
      const ap = conv.find((c) => c.id === e.id);
      const pa = partesDescricao(ap.descricao);
      const parecidas = doPs.filter((p) => {
        if (e.planilhar?.inicioEstimado || e.leitor === "oddsturbo") {
          const n2 = (s2) => normalizarComoSite(s2 ?? "").toLowerCase().replace(/\s+/g, " ").trim();
          const sel = n2(e.planilhar?.selecao);
          const pelaSelecao = !usadas.has(p.id) && p.resultado === "PENDENTE" && !!sel && (n2(p.evento) === sel || n2(p.mercado) === sel);
          if (pelaSelecao || e.planilhar?.inicioEstimado) return pelaSelecao;
        }
        if (usadas.has(p.id) || Math.abs(Date.parse(p.data) - ap.data.getTime()) > 36 * 36e5) return false;
        const horaIgual = !soDia(p.data) && Math.abs(Date.parse(p.data) - ap.data.getTime()) <= 36e5;
        return mesmaPartida(pa.evento, p.evento, horaIgual) && !selecaoDiferente(pa.mercado, pa.evento, p.mercado, p.evento);
      });
      if (parecidas.length) {
        const brl = e.moeda === "BRL" ? "R$" : "US$";
        perguntar({ entrada: e, candidatas: parecidas, texto: `Esta aposta (${m.linha.eventName}, ${m.linha.market}, ${brl}${m.linha.betAmount.toFixed(2)}) é a linha ${parecidas.map((c) => `"${c.evento}, ${c.mercado}" de ${brl}${c.valor.toFixed(2)}`).join(" ou ")} (valor diferente)?` }, m.linha);
        continue;
      }
      novas.push({ entrada: e, linha: m.linha });
    }
  }
  return { novas, fora: fora2, perguntas, jaNaPlanilha, respondidas };
}
var PLANILHADOR_DESDE = Date.parse("2026-12-01T03:00:00.000Z");
function pagamentoNaoBate(result, v, odd, ret, freebet) {
  if (result === "cashout") return ret == null ? "cashout sem o valor recebido" : null;
  if (ret == null) return "a casa não mandou quanto pagou: não dá para ter certeza do resultado";
  const esperado = result === "green" ? freebet ? [v * (odd - 1), v * odd] : [v * odd] : result === "half_green" ? [v * (1 + (odd - 1) / 2)] : result === "half_red" ? [v / 2] : result === "red" ? [0] : [v];
  const ok = esperado.some((e) => Math.abs(ret - e) <= Math.max(0.02, e * 2e-3));
  return ok ? null : `${RESULTADO_TXT[result]}, mas a casa pagou ${ret.toFixed(2)} (esperado ${esperado.map((e) => e.toFixed(2)).join(" ou ")} com valor ${v.toFixed(2)} @ ${odd})`;
}
var RESULTADO_TXT = { green: "ganha", half_green: "meia ganha", half_red: "meia perdida", red: "perdida", void: "anulada" };
function oddPagaArredondada(e, valor2, odd) {
  const ret = e.retorno ?? null;
  if (e.resultado !== "GREEN" || e.aberta || e.planilhar?.freebet === true || e.planilhar?.meia || ret == null || !(valor2 > 0)) return null;
  if (Math.abs(ret - valor2 * odd) <= Math.max(0.02, valor2 * odd * 2e-3)) return null;
  const paga = Math.round(ret / valor2 * 1e3) / 1e3;
  return paga !== odd && Math.abs(paga - odd) <= 6e-3 + 1e-9 && Math.abs(valor2 * paga - ret) <= 0.01 + 1e-9 ? paga : null;
}
function corrigirResultados(jaNaPlanilha) {
  const corrigir = [];
  const duvidas = [];
  for (const { entrada: entrada2, linha: linha2 } of jaNaPlanilha) {
    if (linha2.resultado !== "PENDENTE" || linha2.ajuste || entrada2.aberta) continue;
    if (entrada2.planilhar?.naoReconhecido) {
      duvidas.push({ entrada: entrada2, motivo: "MERCADO_NAO_RECONHECIDO", texto: `não reconheci o cartão desta aposta, que pode já ter finalizado (a casa mostrou: ${entrada2.planilhar.naoReconhecido}): confira o resultado à mão` });
      continue;
    }
    const odd = linha2.odd != null && linha2.odd > 1.001 ? linha2.odd : entrada2.planilhar?.odd;
    if (!odd) {
      duvidas.push({ entrada: entrada2, motivo: "SEM_DADOS", texto: "a linha da planilha está sem odd" });
      continue;
    }
    const oddPaga = oddPagaArredondada(entrada2, linha2.valor, odd);
    const oddUsada = oddPaga ?? odd;
    const r = resultadoProstake({ ...entrada2, valor: linha2.valor }, oddUsada);
    if (!("fora" in r) && r.ok.result !== "pending") {
      const falta = r.ok.result === "green" && oddTruncadaVelvetspin(entrada2, linha2.valor, oddUsada) ? null : pagamentoNaoBate(r.ok.result, linha2.valor, oddUsada, entrada2.retorno ?? null, entrada2.planilhar?.freebet === true);
      if (falta) {
        duvidas.push({ entrada: entrada2, motivo: "RESULTADO_ESTRANHO", texto: falta });
        continue;
      }
    }
    if ("fora" in r) {
      duvidas.push({ entrada: entrada2, motivo: r.fora, texto: r.texto });
      continue;
    }
    if (r.ok.result === "pending") continue;
    if (oddPaga != null) {
      const nota = `odd ${odd} → ${oddPaga} (a casa pagou ${(entrada2.retorno ?? 0).toFixed(2)})`;
      corrigir.push({ entrada: entrada2, linha: linha2, result: r.ok.result, profitLoss: r22((entrada2.retorno ?? 0) - linha2.valor), betAmount: r22(r.ok.betAmount), notes: r.ok.notes ? `${r.ok.notes} · ${nota}` : nota, odd: oddPaga });
      continue;
    }
    corrigir.push({ entrada: entrada2, linha: linha2, result: r.ok.result, profitLoss: r.ok.profitLoss, betAmount: r22(r.ok.betAmount), notes: r.ok.notes });
  }
  return { corrigir, duvidas };
}
var LEITOR_PLANILHAR = { stake: "stake", duel: "betby", augebet: "betby", jogai: "betby", "1win": "1win", oddsturbo: "oddsturbo", velvetspin: "stake", golazo: "stake" };
function trocarInicioEstimado(entradas, guardadas, op = {}) {
  return entradas.map((e) => e.planilhar?.inicioEstimado ? { ...e, planilhar: { ...e.planilhar, inicio: guardadas.get(e.id) ?? (op.manterLeitura ? e.planilhar.inicio : null) } } : e);
}
function avisosDasPendentes(a, linhas, lidas, agora) {
  const casaDaLinha = (l) => casaProstake(l.casa).toLowerCase();
  const daCasa = linhas.filter((l) => lidas.has(casaDaLinha(l)) && !l.ajuste && !l.bonus);
  const chave = (l) => JSON.stringify([l.planilhaId, casaDaLinha(l), normalizarComoSite(l.evento ?? "").replace(/ (x|vs) /gi, " "), normalizarComoSite(l.mercado ?? ""), l.valor, l.odd, Date.parse(l.data)]);
  const soltas = [...a.novas, ...a.fora, ...a.perguntas].map((x) => x.entrada);
  const podeSer = (l) => soltas.filter((e) => casaProstake(e.casa).toLowerCase() === casaDaLinha(l) && Math.abs(e.valor - l.valor) <= 0.1);
  const inicioAte = (l) => (soDia(l.data) ? 24 * 36e5 : 0) + Date.parse(l.data);
  const grupos = /* @__PURE__ */ new Map();
  for (const l of daCasa) (grupos.get(chave(l)) ?? grupos.set(chave(l), []).get(chave(l))).push(l);
  const out = [];
  const jaAvisadas = /* @__PURE__ */ new Set();
  for (const g of grupos.values()) {
    if (g.length < 2 || !g.some((l2) => l2.resultado === "PENDENTE")) continue;
    const ids = new Set(g.map((l2) => l2.id));
    const certas = new Set([...a.jaNaPlanilha.filter((x) => ids.has(x.linha.id)), ...[...a.perguntas, ...a.respondidas ?? []].filter((q) => q.candidatas.some((c) => ids.has(c.id)))].map((x) => x.entrada.id));
    const naCasa = certas.size;
    if (!naCasa || (/* @__PURE__ */ new Set([...certas, ...podeSer(g[0]).map((e) => e.id)])).size >= g.length) continue;
    const ord = [...g].sort((x, y) => Date.parse(x.criadaEm) - Date.parse(y.criadaEm));
    const l = [...ord].reverse().find((x) => x.resultado === "PENDENTE");
    g.forEach((x) => jaAvisadas.add(x.id));
    const quando = ord.map((x) => diaBr(Date.parse(x.criadaEm))).join(" e ");
    out.push({ id: l.id, casa: l.casa, motivo: "REPETIDA", texto: `${l.evento}, ${l.mercado} (${l.valor.toFixed(2)}): ${g.length} linhas iguais na planilha (lançadas ${quando}) e ${naCasa} ${naCasa === 1 ? "aposta" : "apostas"} na casa` });
  }
  const ocupadas = /* @__PURE__ */ new Set([...a.jaNaPlanilha.map((x) => x.linha.id), ...[...a.perguntas, ...a.respondidas ?? []].flatMap((q) => q.candidatas.map((c) => c.id)), ...jaAvisadas]);
  for (const l of daCasa) {
    const idade = agora - inicioAte(l);
    if (l.resultado !== "PENDENTE" || ocupadas.has(l.id) || podeSer(l).length || !(idade >= 3 * 36e5 && idade <= 48 * 36e5)) continue;
    out.push({ id: l.id, casa: l.casa, motivo: "NAO_ESTA_NA_CASA", texto: `${l.evento}, ${l.mercado} (${l.valor.toFixed(2)}): pendente na planilha, o jogo já passou e não está entre as apostas lidas da casa` });
  }
  return out;
}
function previaPlanilhador(porCasa, linhasPlanilha, planilhaDaCasa2, op) {
  const avisosLinha = [];
  const entradas = [];
  const planilhaPorCasa = /* @__PURE__ */ new Map();
  const avisos = [];
  const contagem = {};
  const conta = (nome2) => contagem[nome2] ??= { semLeitor: 0, outraMoeda: 0 };
  for (const { casa, entradas: lista2 } of porCasa) {
    const leitor = casa.leitor ? LEITOR_PLANILHAR[casa.leitor] : void 0;
    if (!leitor) {
      if (lista2.length) avisos.push(`${casa.nome}: casa sem leitor completo, fora do planilhador.`);
      conta(casa.nome).semLeitor += lista2.length;
      continue;
    }
    const nomePs = `${casa.nome}|${casa.moeda}`;
    if (!planilhaPorCasa.has(nomePs)) planilhaPorCasa.set(nomePs, planilhaDaCasa2(casa));
    let outraMoeda = 0;
    for (const e of lista2) {
      if (e.moeda && e.moeda !== casa.moeda) {
        outraMoeda++;
        continue;
      }
      entradas.push({ ...e, leitor, casa: casa.nome, moeda: casa.moeda });
    }
    if (outraMoeda) avisos.push(`${casa.nome}: ${outraMoeda} aposta(s) em outra moeda ignorada(s).`);
    conta(casa.nome).outraMoeda += outraMoeda;
  }
  const chave = (e) => `${casaProstake(e.casa)}|${e.moeda}`;
  const unicas = [...new Map(entradas.map((e) => [`${chave(e)}|${e.id}`, e])).values()];
  const a = { novas: [], fora: [], perguntas: [], jaNaPlanilha: [], respondidas: [] };
  for (const moeda of ["USD", "BRL"]) {
    const daMoeda = unicas.filter((e) => e.moeda === moeda);
    if (!daMoeda.length) continue;
    const ids = /* @__PURE__ */ new Set([...[...planilhaPorCasa].filter(([k, p]) => k.endsWith(`|${moeda}`) && p).map(([, p]) => p.id), ...op.casarCom?.[moeda] ?? []]);
    const linhasMoeda = linhasPlanilha.filter((l) => ids.has(l.planilhaId));
    const r = planilhar(daMoeda, linhasMoeda, (e) => planilhaPorCasa.get(`${e.casa}|${e.moeda}`) ?? null, op);
    for (const k of ["novas", "fora", "perguntas", "jaNaPlanilha", "respondidas"]) a[k].push(...r[k]);
    avisosLinha.push(...avisosDasPendentes(r, linhasMoeda, new Set(daMoeda.map((e) => casaProstake(e.casa).toLowerCase())), op.agora ?? Date.now()));
  }
  const b = corrigirResultados(a.jaNaPlanilha);
  const pendentesAbertas = a.jaNaPlanilha.filter((x) => x.linha.resultado === "PENDENTE" && !x.linha.ajuste && x.entrada.aberta).length;
  const dados = corrigirDados(a.jaNaPlanilha, (e) => planilhaPorCasa.get(`${e.casa}|${e.moeda}`) ?? null);
  return { ...a, ...b, dados, avisosLinha, pendentesAbertas, avisos, contagem };
}
function corrigirDados(jaNaPlanilha, planilhaDe) {
  const out = [];
  for (const { entrada: e, linha: px } of jaNaPlanilha) {
    const d = e.planilhar;
    if (e.leitor !== "oddsturbo" || e.textoCortado || !d?.times || d.inicioEstimado || d.multipla || px.ajuste || timesDoEvento(px.evento)) continue;
    const pl = planilhaDe(e);
    if (!pl) continue;
    const m = montarLinha({ ...e, aberta: true, resultado: void 0, retorno: null }, pl, { desde: 0 });
    if (!m.linha) continue;
    const patch2 = {};
    if (m.linha.eventName !== px.evento) patch2.event_name = m.linha.eventName;
    if (m.linha.market !== px.mercado) patch2.market = m.linha.market;
    if (Math.abs(Date.parse(m.linha.betDate) - Date.parse(px.data)) > 6e4) patch2.bet_date = m.linha.betDate;
    if (!Object.keys(patch2).length) continue;
    patch2.sport = m.linha.sport;
    out.push({ entrada: e, linha: px, patch: patch2, nova: m.linha });
  }
  return out;
}
function corpoAddBet(l) {
  const { bankrollId, profitLoss, ...bet } = l;
  return { bankrollId, bet: { ...bet, ...l.result === "cashout" ? { profitLoss } : {} } };
}
function patchResultado(c, planilha) {
  const l = c.linha;
  if (l.comissao != null && l.comissao !== 0) return { duvida: "a linha tem comissão: confira à mão" };
  const patch2 = { result: c.result, profit_loss: c.profitLoss, commission_deducted: 0 };
  if (c.odd != null && c.result === "green") patch2.odds = c.odd;
  if (c.result === "cashout") {
    patch2.bet_amount = c.betAmount;
    if (planilha?.tipoUnidade !== "monetary") {
      if (!l.unidades || !(l.valor > 0)) return { duvida: "cashout numa linha sem as unidades: confira à mão" };
      patch2.units_bet = tresCasas((c.betAmount / (l.valor / l.unidades)).toFixed(4));
    }
  }
  return { patch: patch2 };
}
var RESULTADO_DA_LINHA = { pending: "PENDENTE", green: "GREEN", red: "RED", void: "VOID", half_green: "MEIO_GREEN", half_red: "MEIO_RED", cashout: "CASHOUT" };
var CENTAVOS2 = 0.1;
function conferirGravadas(c, jaNaPlanilha, apostas) {
  const out = [];
  const perto = (a, b, tol) => a != null && Math.abs(a - b) <= tol;
  for (const n2 of c.novas ?? []) {
    const chave = `n:${n2.casa}|${n2.id}`;
    const l = n2.linha;
    const px = jaNaPlanilha.find((x) => x.entrada.id === n2.id && x.entrada.casa === n2.casa)?.linha;
    if (!px) {
      out.push({ chave, ok: false, texto: `não achei na planilha a linha gravada (${l.eventName}, ${l.market})` });
      continue;
    }
    const lucro = l.result === "pending" ? 0 : l.profitLoss;
    const dv = px.valor != null ? Math.abs(px.valor - l.betAmount) : Infinity;
    const centavos3 = dv > 5e-3 && dv < CENTAVOS2;
    const dif = [px.planilhaId !== l.bankrollId && "planilha", px.casa !== l.bookmaker && `casa (${px.casa})`, px.evento !== l.eventName && `jogo (${px.evento})`, px.mercado !== l.market && `mercado (${px.mercado})`, Math.abs(Date.parse(px.data) - Date.parse(l.betDate)) > 6e4 && `data (${px.data})`, !perto(px.odd, l.odds, 5e-4) && `odd (${px.odd})`, !perto(px.valor, l.betAmount, CENTAVOS2 - 1e-6) && `valor (${px.valor})`, px.unidades !== void 0 && !perto(px.unidades, l.unitsBet, 5e-4) && `unidades (${px.unidades})`, px.resultado !== RESULTADO_DA_LINHA[l.result] && `resultado (${px.resultado})`, !perto(px.lucro, lucro, 0.01) && !(centavos3 && l.betAmount > 0 && perto(px.lucro, lucro * px.valor / l.betAmount, 0.01)) && `lucro (${px.lucro})`].filter(Boolean);
    const nota = centavos3 ? ` (valor ${px.valor.toFixed(2)} no ProStake, arredondado nos centavos)` : "";
    out.push({ chave, ok: !dif.length, texto: dif.length ? `${l.eventName}: na planilha ficou diferente, ${dif.join(", ")}` : `${l.eventName}: conferida na planilha ✓${nota}`, ...dif.length ? {} : { linhaId: px.id } });
  }
  for (const k of c.corrigir ?? []) {
    const chave = `c:${k.linhaId}`;
    const px = apostas.find((a) => a.id === k.linhaId);
    if (!px) {
      out.push({ chave, ok: false, texto: "a linha corrigida não aparece mais na planilha" });
      continue;
    }
    const dif = [px.resultado !== RESULTADO_DA_LINHA[k.result] && `resultado (${px.resultado})`, !perto(px.lucro, k.profitLoss, 0.01) && `lucro (${px.lucro})`, !perto(px.valor, k.betAmount, CENTAVOS2 - 1e-6) && `valor (${px.valor})`, k.odd != null && !perto(px.odd, k.odd, 5e-4) && `odd (${px.odd})`].filter(Boolean);
    out.push({ chave, ok: !dif.length, texto: dif.length ? `${px.evento}: na planilha ficou diferente, ${dif.join(", ")}` : `${px.evento}: resultado conferido na planilha ✓`, ...dif.length ? {} : { linhaId: px.id } });
  }
  for (const k of c.dados ?? []) {
    const chave = `d:${k.linhaId}`;
    const px = apostas.find((a) => a.id === k.linhaId);
    if (!px) {
      out.push({ chave, ok: false, texto: "a linha com os dados corrigidos não aparece mais na planilha" });
      continue;
    }
    const p = k.patch;
    const dif = [p.event_name != null && px.evento !== p.event_name && `jogo (${px.evento})`, p.market != null && px.mercado !== p.market && `mercado (${px.mercado})`, p.bet_date != null && !(Math.abs(Date.parse(px.data) - Date.parse(p.bet_date)) <= 6e4) && `data (${px.data})`].filter(Boolean);
    out.push({ chave, ok: !dif.length, texto: dif.length ? `${px.evento}: dados na planilha ficaram diferentes, ${dif.join(", ")}` : `${px.evento}: jogo, mercado e data conferidos na planilha ✓`, ...dif.length ? {} : { linhaId: px.id } });
  }
  return out;
}
var RES_LINHA = { green: "GREEN", red: "RED", void: "VOID", half_green: "MEIO_GREEN", half_red: "MEIO_RED", cashout: "CASHOUT" };
var TRAVA_DA_LINHA = { PENDENTE: "pending", GREEN: "green", RED: "red", VOID: "void", MEIO_GREEN: "half_green", MEIO_RED: "half_red", CASHOUT: "cashout" };
var TXT = { PENDENTE: "pendente", GREEN: "green", RED: "red", VOID: "anulada", MEIO_GREEN: "½ green", MEIO_RED: "½ red", CASHOUT: "cashout" };
var diaIso = (ms2) => new Date(ms2 - 3 * 36e5).toISOString().slice(0, 10);
function conferirPlanilhas(p, linhas, op) {
  const noPeriodo = (ms2) => Number.isFinite(ms2) && diaIso(ms2) >= op.de && diaIso(ms2) <= op.ate;
  const casaL = (nome2) => casaProstake(nome2).toLowerCase();
  const daLinha = (l, grupo, motivo, extra = {}) => ({ grupo, casa: l.casa, jogo: l.evento, mercado: l.mercado, valor: l.valor, moeda: op.planilhas.get(l.planilhaId) ?? "USD", data: diaBr(Date.parse(l.data)), motivo, linhaId: l.id, ...extra });
  const itens = [];
  const gravarCorrecao = (c) => {
    const r = patchResultado(c, op.planilhaPorId?.(c.linha.planilhaId) ?? null);
    if ("duvida" in r) return { semGravar: r.duvida };
    return { gravar: { tipo: "corrigir", id: c.linha.id, bankrollId: c.linha.planilhaId, trava: TRAVA_DA_LINHA[c.linha.resultado], patch: r.patch } };
  };
  const excluir = (l) => ({ gravar: { tipo: "excluir", id: l.id, bankrollId: l.planilhaId, trava: TRAVA_DA_LINHA[l.resultado] } });
  const todas = [...p.jaNaPlanilha.map((x) => x.entrada), ...p.novas.map((x) => x.entrada), ...p.fora.map((x) => x.entrada), ...p.perguntas.map((x) => x.entrada), ...p.respondidas.map((x) => x.entrada)];
  const lidaDesde = /* @__PURE__ */ new Map();
  for (const e of todas) {
    const ms2 = e.planilhar?.inicio ? Date.parse(e.planilhar.inicio) : NaN;
    const k = casaL(e.casa);
    if (!lidaDesde.has(k)) lidaDesde.set(k, Infinity);
    if (Number.isFinite(ms2) && ms2 < lidaDesde.get(k)) lidaDesde.set(k, ms2);
  }
  const doPeriodo = linhas.filter((l) => op.planilhas.has(l.planilhaId) && !l.ajuste && !l.bonus && noPeriodo(Date.parse(l.data)));
  const corrigidas = /* @__PURE__ */ new Set();
  for (const c of p.corrigir) {
    if (!op.planilhas.has(c.linha.planilhaId) || !noPeriodo(Date.parse(c.linha.data))) continue;
    corrigidas.add(c.linha.id);
    itens.push(daLinha(c.linha, "RESULTADO_ERRADO", `pendente na planilha; a casa já deu ${TXT[RES_LINHA[c.result]]}`, { entradaId: c.entrada.id, corrigir: "CORRIGIR_RESULTADO", ...gravarCorrecao(c) }));
  }
  const resolvidas = p.jaNaPlanilha.filter((x) => x.linha.resultado !== "PENDENTE" && !x.entrada.aberta && op.planilhas.has(x.linha.planilhaId) && noPeriodo(Date.parse(x.linha.data)));
  const daCasa = corrigirResultados(resolvidas.map((x) => ({ ...x, linha: { ...x.linha, resultado: "PENDENTE" } }))).corrigir;
  for (const c of daCasa) {
    const l = resolvidas.find((x) => x.linha.id === c.linha.id).linha;
    if (RES_LINHA[c.result] === l.resultado) continue;
    const extra = l.resultado === "CASHOUT" ? { semGravar: "a linha está como cashout (o valor foi trocado): corrija à mão" } : gravarCorrecao({ ...c, linha: l });
    itens.push(daLinha(l, "RESULTADO_ERRADO", `planilha ${TXT[l.resultado]}, casa ${TXT[RES_LINHA[c.result]]}`, { entradaId: c.entrada.id, corrigir: "CORRIGIR_RESULTADO", ...extra }));
  }
  for (const n2 of p.novas) {
    if (!op.planilhas.has(n2.linha.bankrollId) || !noPeriodo(Date.parse(n2.linha.betDate))) continue;
    itens.push({ grupo: "FALTA_NA_PLANILHA", casa: n2.entrada.casa, jogo: n2.linha.eventName, mercado: n2.linha.market, valor: n2.linha.betAmount, moeda: n2.entrada.moeda, data: diaBr(Date.parse(n2.linha.betDate)), motivo: "não está na planilha", entradaId: n2.entrada.id, corrigir: "PLANILHAR" });
  }
  const NAO_VAI = /* @__PURE__ */ new Set(["FREEBET_NAO_GREEN", "FREEBET_ABERTA", "CASHOUT_DEVOLVIDO"]);
  for (const f of p.fora) {
    if (NAO_VAI.has(f.motivo)) continue;
    const ms2 = f.entrada.planilhar?.inicio ? Date.parse(f.entrada.planilhar.inicio) : NaN;
    if (!noPeriodo(ms2)) continue;
    const pl = op.planilhaDe(f.entrada);
    const pj = f.entrada.planilhar;
    const dados = { casa: f.entrada.casa, jogo: pj ? pj.times ? pj.times.join(" vs ") : pj.jogo : "", mercado: pj ? `${pj.mercado}: ${pj.selecao}` : "", valor: f.entrada.valor, moeda: f.entrada.moeda, data: diaBr(ms2), entradaId: f.entrada.id };
    if (!pl) itens.push({ grupo: "NAO_VERIFICAVEL", ...dados, motivo: `casa sem planilha definida (${f.texto})` });
    else if (op.planilhas.has(pl)) itens.push({ grupo: "FALTA_NA_PLANILHA", ...dados, motivo: f.motivo === "ANTES_DO_INICIO" ? 'não está na planilha (antes do "Planilhar a partir de")' : `não está na planilha; o Planilhar não lança: ${f.texto}` });
  }
  const ocupadas = /* @__PURE__ */ new Set([...p.jaNaPlanilha.map((x) => x.linha.id), ...[...p.perguntas, ...p.respondidas].flatMap((q) => q.candidatas.map((c) => c.id))]);
  const soltas = [...p.novas, ...p.fora, ...p.perguntas].map((x) => x.entrada);
  const podeSer = (l) => soltas.some((e) => casaL(e.casa) === casaL(l.casa) && Math.abs(e.valor - l.valor) <= 0.1 && (!e.planilhar?.inicio || Math.abs(Date.parse(e.planilhar.inicio) - Date.parse(l.data)) <= 36 * 36e5));
  const lidaNaData = (l) => lidaDesde.has(casaL(l.casa)) && Date.parse(l.data) >= lidaDesde.get(casaL(l.casa));
  const chave = (l) => JSON.stringify([l.planilhaId, casaL(l.casa), normalizarComoSite(l.evento ?? "").replace(/ (x|vs) /gi, " "), normalizarComoSite(l.mercado ?? ""), l.valor, l.odd, Date.parse(l.data)]);
  const grupos = /* @__PURE__ */ new Map();
  for (const l of doPeriodo.filter(lidaNaData)) (grupos.get(chave(l)) ?? grupos.set(chave(l), []).get(chave(l))).push(l);
  const repetidas = /* @__PURE__ */ new Set();
  for (const g of grupos.values()) {
    if (g.length < 2) continue;
    const naCasa = g.filter((l) => ocupadas.has(l.id)).length;
    if (!naCasa || naCasa >= g.length || g.some(podeSer)) continue;
    g.forEach((l) => repetidas.add(l.id));
    const sobra = [...g].sort((x, y) => Date.parse(y.criadaEm) - Date.parse(x.criadaEm)).find((l) => !ocupadas.has(l.id));
    itens.push(daLinha(sobra, "DUPLICADA", `${g.length} linhas iguais na planilha (lançadas ${g.map((x) => diaBr(Date.parse(x.criadaEm))).join(" e ")}) e ${naCasa} ${naCasa === 1 ? "aposta" : "apostas"} na casa`, excluir(sobra)));
  }
  const JANELA = 48 * 36e5;
  const lidaEm = (l) => op.lidaEm?.(l.casa) ?? op.agora ?? Date.now();
  const depois = (l) => Date.parse(l.criadaEm) > lidaEm(l);
  const naJanela = (l) => lidaNaData(l) && Date.parse(l.data) >= lidaEm(l) - JANELA;
  const casadas = doPeriodo.filter((x) => ocupadas.has(x.id));
  const gemea = (l) => casadas.find((x) => casaL(x.casa) === casaL(l.casa) && x.planilhaId === l.planilhaId && Math.abs(x.valor - l.valor) <= 5e-3 && x.odd === l.odd && x.data === l.data && mesmaPartida(x.evento, l.evento));
  for (const l of doPeriodo) {
    if (ocupadas.has(l.id) || repetidas.has(l.id) || corrigidas.has(l.id)) continue;
    if (!lidaDesde.has(casaL(l.casa))) itens.push(daLinha(l, "NAO_VERIFICAVEL", `${l.casa}: sem leitura da casa (conta antiga, fora do Atualizar ou casa sem leitor)`));
    else if (!lidaNaData(l)) itens.push(daLinha(l, "NAO_VERIFICAVEL", "antes da aposta mais antiga lida da casa"));
    else if (depois(l)) itens.push(daLinha(l, "NAO_VERIFICAVEL", "lançada na planilha depois da leitura da casa: rode o Atualizar e confira de novo"));
    else if (!naJanela(l)) itens.push(daLinha(l, "NAO_VERIFICAVEL", "jogo mais de 48 h antes da leitura da casa (páginas antigas podem faltar)"));
    else if (gemea(l)) {
      const g = gemea(l);
      const seguro = normalizarComoSite(g.mercado ?? "") === normalizarComoSite(l.mercado ?? "") && !podeSer(l);
      itens.push(daLinha(l, "DUPLICADA", `mesma aposta de outra linha já casada com a casa, com o texto diferente ("${g.evento}, ${g.mercado}")`, seguro ? excluir(l) : { semGravar: "mercado diferente da outra linha ou aposta da casa ainda sem par: confira e apague à mão" }));
    } else if (podeSer(l)) itens.push(daLinha(l, "NAO_VERIFICAVEL", "pode ser uma aposta da casa ainda sem par (mesmo valor): confira no Planilhar"));
    else itens.push(daLinha(l, "NAO_EXISTE_NA_CASA", "lançada na planilha e não está entre as apostas lidas da casa"));
  }
  for (const q of p.perguntas) {
    const ms2 = q.entrada.planilhar?.inicio ? Date.parse(q.entrada.planilhar.inicio) : NaN;
    if (noPeriodo(ms2) && q.candidatas.some((c) => op.planilhas.has(c.planilhaId))) itens.push({ grupo: "NAO_VERIFICAVEL", casa: q.entrada.casa, jogo: q.entrada.planilhar?.jogo ?? "", mercado: q.entrada.planilhar?.mercado ?? "", valor: q.entrada.valor, moeda: q.entrada.moeda, data: diaBr(ms2), motivo: `pergunta em aberto no Planilhar: ${q.texto}`, entradaId: q.entrada.id });
  }
  return { itens, conferidas: doPeriodo.length };
}
init_define_process_env();
function idsVistosNaPrevia(p) {
  const ids = /* @__PURE__ */ new Set();
  for (const k of ["novas", "fora", "perguntas", "jaNaPlanilha", "duvidas", "dados"]) {
    const lista2 = p[k];
    if (!Array.isArray(lista2)) continue;
    for (const x of lista2) {
      const motivo = x?.motivo;
      if (k === "fora" && (motivo === "ANTES_DO_INICIO" || motivo === "SEM_PLANILHA")) continue;
      const id = x?.entrada?.id;
      if (typeof id === "string" && id) ids.add(id);
    }
  }
  return ids;
}
function apostasForaDaPagina(relatorio, vistos, desde) {
  const out = [];
  const ja = /* @__PURE__ */ new Set();
  for (const pl of relatorio?.planilhas ?? []) for (const i of [...pl?.itens ?? [], ...(pl?.informativos ?? []).filter((x) => x?.tipo === "SEM_JOGO_FORA")]) {
    if (i?.tipo !== "SO_NA_CASA" && i?.tipo !== "SEM_JOGO_FORA" || typeof i.apostaId !== "string" || !i.apostaId) continue;
    const chave = `${i.casaId ?? i.casa ?? ""}|${i.apostaId}`;
    if (vistos.has(i.apostaId) || ja.has(chave)) continue;
    const t = Date.parse(i.data ?? "");
    if (Number.isFinite(desde) && Number.isFinite(t) && t < desde) continue;
    ja.add(chave);
    const texto2 = String(i.texto ?? "");
    const c = i.copiar ?? null;
    const num4 = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
    const detalhe = { valor: num4(c?.valor) ?? num4(i.valor), moeda: c?.moeda === "USD" || c?.moeda === "BRL" ? c.moeda : null, mercado: (c?.mercado || i.mercado) ?? null, selecao: c?.selecao || null, odd: num4(c?.odd) ?? num4(i.odd), resultado: String(i.dif ?? "").split("(")[0].trim() || null };
    out.push({ id: i.apostaId, casa: String(i.casa ?? "").trim(), casaId: i.casaId ?? null, jogo: String(i.jogo ?? ""), data: i.data ?? "", texto: texto2, copiar: String(c?.texto ?? texto2), detalhe });
  }
  return out.sort((a, b) => a.data.localeCompare(b.data));
}
init_define_process_env();
function resumoPorCasa(porCasa, p, nomePlanilha2) {
  const out = /* @__PURE__ */ new Map();
  for (const { casa, entradas } of porCasa) {
    const k = `${casa.nome}|${casa.moeda}`;
    const r = out.get(k) ?? { casa: casa.nome, moeda: casa.moeda, recebidas: 0, novas: 0, jaNaPlanilha: 0, jaEm: [], antes: 0, semPlanilha: 0, fora: 0, perguntas: 0, respondidas: 0, semLeitor: 0, outraMoeda: 0, corrigir: 0, repetidas: 0 };
    r.recebidas += entradas.length;
    out.set(k, r);
  }
  const de = (x) => out.get(`${x.entrada.casa}|${x.entrada.moeda}`) ?? [...out.values()].find((r) => r.casa === x.entrada.casa);
  for (const x of p.novas) de(x) && de(x).novas++;
  for (const x of p.perguntas) de(x) && de(x).perguntas++;
  for (const x of p.respondidas) de(x) && de(x).respondidas++;
  for (const x of p.corrigir) de(x) && de(x).corrigir++;
  for (const x of p.fora) {
    const r = de(x);
    if (!r) continue;
    if (x.motivo === "ANTES_DO_INICIO") r.antes++;
    else if (x.motivo === "SEM_PLANILHA") r.semPlanilha++;
    else r.fora++;
  }
  for (const x of p.jaNaPlanilha) {
    const r = de(x);
    if (!r) continue;
    r.jaNaPlanilha++;
    const nome2 = nomePlanilha2(x.linha.planilhaId) ?? "outra planilha";
    const g = r.jaEm.find((j) => j.planilha === nome2);
    if (g) g.n++;
    else r.jaEm.push({ planilha: nome2, n: 1 });
  }
  for (const [nome2, c] of Object.entries(p.contagem ?? {})) {
    const r = [...out.values()].find((x) => x.casa === nome2);
    if (r) r.semLeitor += c.semLeitor, r.outraMoeda += c.outraMoeda;
  }
  for (const r of out.values()) r.repetidas = Math.max(0, r.recebidas - (r.novas + r.jaNaPlanilha + r.antes + r.semPlanilha + r.fora + r.perguntas + r.respondidas + r.semLeitor + r.outraMoeda));
  return [...out.values()];
}
var normJ = (s2) => String(s2 ?? "").toLowerCase().replace(/\s+/g, " ").replace(/\s+,/g, ",").trim();
function partesDoJogo(p) {
  if (!p) return { jogo: "", mercado: null, selecao: null, pernas: [] };
  const jogo = p.times?.length ? p.times.join(" x ") : String(p.jogo ?? "").trim();
  const mercado = p.mercado && normJ(p.mercado) !== normJ(jogo) ? String(p.mercado).trim() : null;
  const selecao = p.selecao && normJ(p.selecao) !== normJ(jogo) && normJ(p.selecao) !== normJ(p.mercado) ? String(p.selecao).trim() : null;
  const fonte = p.multipla ? String(p.selecao ?? p.jogo ?? "") : "";
  const vistos = /* @__PURE__ */ new Set();
  const pernas = fonte.split(/\s*,\s+|\s+,\s*|\s+\/\s+/).map((x) => x.trim()).filter((x) => x && !vistos.has(normJ(x)) && vistos.add(normJ(x)));
  return { jogo, mercado, selecao, pernas };
}
function textoDoJogo(p) {
  if (!p) return null;
  const x = partesDoJogo(p);
  return `${x.jogo}${x.mercado ? `, ${x.mercado}` : ""}${x.selecao ? `: ${x.selecao}` : ""}`;
}
var ErroPlanilhador = class extends Error {
};
var TIPO_RESPOSTAS = "planilhar-respostas";
async function lerRespostas(db) {
  const r = await db.backup.findFirst({ where: { tipo: TIPO_RESPOSTAS }, orderBy: { criadoEm: "desc" }, select: { arquivoUrl: true } });
  try {
    const o = JSON.parse(r?.arquivoUrl ?? "{}");
    return o && typeof o === "object" && !Array.isArray(o) ? o : {};
  } catch {
    return {};
  }
}
async function gravarResposta(db, id, resposta2, agora = /* @__PURE__ */ new Date()) {
  return db.$transaction(async (tx) => {
    const atual = await lerRespostas(tx);
    if (resposta2) atual[id] = { r: resposta2, em: agora.toISOString() };
    else delete atual[id];
    const fica = Object.fromEntries(Object.entries(atual).sort((a, b) => b[1].em.localeCompare(a[1].em)).slice(0, 2e3));
    await tx.backup.deleteMany({ where: { tipo: TIPO_RESPOSTAS } });
    await tx.backup.create({ data: { tipo: TIPO_RESPOSTAS, arquivoUrl: JSON.stringify(fica), criadoEm: agora } });
    return { ok: true, respostas: Object.keys(fica).length };
  });
}
var txt = (n2) => external_exports.string().max(n2);
var LIMITE_TEXTO = { jogo: 300, mercado: 300, selecao: 300, time: 150 };
var cortado = (n2) => external_exports.string().max(5e3).transform((s2) => s2.length > n2 ? `${s2.slice(0, n2 - 1).trimEnd()}…` : s2);
var planilhar2 = external_exports.object({ jogo: cortado(LIMITE_TEXTO.jogo), times: external_exports.tuple([cortado(LIMITE_TEXTO.time), cortado(LIMITE_TEXTO.time)]).nullable(), mercado: cortado(LIMITE_TEXTO.mercado), selecao: cortado(LIMITE_TEXTO.selecao), odd: external_exports.number().positive().max(1e5).nullable(), inicio: external_exports.string().datetime({ offset: true }).nullable(), esporte: txt(80).nullable().optional().transform((v) => v ?? null), freebet: external_exports.boolean().optional(), multipla: external_exports.boolean(), meia: external_exports.enum(["MEIO_GREEN", "MEIO_RED"]).optional(), inicioEstimado: external_exports.boolean().optional(), naoReconhecido: txt(300).optional(), esporteSugerido: txt(80).optional() });
var entrada = external_exports.object({ id: external_exports.string().min(1).max(120), moeda: external_exports.enum(["USD", "BRL"]).optional(), valor: external_exports.number().nonnegative().max(1e6), aberta: external_exports.boolean(), resultado: external_exports.enum(["GREEN", "RED", "VOID", "CASHOUT"]).optional(), retorno: external_exports.number().nonnegative().max(1e7).nullable().optional(), planilhar: planilhar2.optional() });
var RESULT = external_exports.enum(["green", "red", "void", "half_green", "half_red", "cashout"]);
var LINHA = external_exports.object({ bankrollId: txt(80), betDate: external_exports.string().datetime({ offset: true }), bookmaker: txt(120), eventName: txt(400), market: txt(400), sport: txt(80), tipster: txt(40), unitsBet: external_exports.number(), betAmount: external_exports.number(), odds: external_exports.number(), result: external_exports.union([RESULT, external_exports.literal("pending")]), profitLoss: external_exports.number(), commission: external_exports.literal(0), currency: external_exports.enum(["USDC", "BRL"]), notes: txt(100) });
var PEDIDO_PLANILHADOR = external_exports.object({ casas: external_exports.array(external_exports.object({ casaId: external_exports.string().min(1).max(40), entradas: external_exports.array(external_exports.unknown()).max(3e3) })).min(1).max(40), prostakeLidoEm: external_exports.string().datetime({ offset: true }).optional(), respostas: external_exports.array(external_exports.object({ operacao: external_exports.string().max(60), corpo: external_exports.unknown().optional(), falhou: external_exports.boolean().optional() })).max(50).optional(), desde: external_exports.string().datetime({ offset: true }).optional(), conferirModo: external_exports.object({ de: external_exports.string().regex(/^\d{4}-\d{2}-\d{2}$/), ate: external_exports.string().regex(/^\d{4}-\d{2}-\d{2}$/), planilhas: external_exports.array(txt(80)).max(20).optional(), casasLidasEm: external_exports.string().datetime({ offset: true }).optional() }).refine((m) => m.de <= m.ate, "período invertido").optional(), conferir: external_exports.object({ novas: external_exports.array(external_exports.object({ id: txt(120), casa: txt(120), linha: LINHA })).max(200).optional(), corrigir: external_exports.array(external_exports.object({ linhaId: txt(80), result: RESULT, profitLoss: external_exports.number(), betAmount: external_exports.number(), odd: external_exports.number().positive().optional() })).max(200).optional(), dados: external_exports.array(external_exports.object({ linhaId: txt(80), patch: external_exports.object({ event_name: txt(300).optional(), market: txt(300).optional(), bet_date: external_exports.string().datetime({ offset: true }).optional(), sport: txt(80).optional() }).strict() })).max(200).optional() }).optional() });
var PROSTAKE_VALIDADE_MS = 30 * 6e4;
var leitorDasEntradas = (es) => {
  const ls = [...new Set(es.map((e) => String(e.id).split(":")[0]))];
  return ls.length === 1 && ["stake", "duel", "augebet", "jogai", "1win", "oddsturbo", "velvetspin", "golazo"].includes(ls[0]) ? ls[0] : null;
};
function validarEntradas(entradas) {
  const boas = [];
  const avisos = [];
  let ruins = 0;
  let cortadas = 0;
  let motivo = "";
  const grande = (s2, n2) => typeof s2 === "string" && s2.length > n2;
  for (const e of entradas) {
    const v = entrada.safeParse(e);
    if (!v.success) {
      ruins++;
      motivo ||= v.error.issues.slice(0, 2).map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
      continue;
    }
    const p = e.planilhar;
    const corte = !!p && (grande(p.jogo, LIMITE_TEXTO.jogo) || grande(p.mercado, LIMITE_TEXTO.mercado) || grande(p.selecao, LIMITE_TEXTO.selecao) || Array.isArray(p.times) && p.times.some((t) => grande(t, LIMITE_TEXTO.time)));
    if (corte) cortadas++;
    boas.push(corte ? { ...v.data, textoCortado: true } : v.data);
  }
  if (ruins) avisos.push(`${ruins} aposta(s) com dados fora do padrão ficaram de fora (${motivo}).`);
  if (cortadas) avisos.push(`${cortadas} aposta(s) com o texto do jogo grande demais entraram com o texto cortado (confira o jogo na planilha).`);
  return { boas, avisos };
}
async function previaDoPlanilhador(db, pedidoBruto, desdePadrao2 = PLANILHADOR_DESDE, agora = /* @__PURE__ */ new Date()) {
  const avisos = [];
  const desde = pedidoBruto.desde ? Date.parse(pedidoBruto.desde) : desdePadrao2;
  const pedido = { ...pedidoBruto, casas: pedidoBruto.casas.map((c) => {
    const v = validarEntradas(c.entradas);
    avisos.push(...v.avisos);
    return { casaId: c.casaId, entradas: v.boas };
  }) };
  let respostas = pedido.respostas;
  let lidaEm = pedido.respostas ? pedido.prostakeLidoEm ? new Date(pedido.prostakeLidoEm) : agora : null;
  if (!respostas) {
    const l = await db.prostakeLeitura.findFirst({ where: { respostas: { not: Prisma.AnyNull } }, orderBy: { lidaEm: "desc" }, select: { lidaEm: true, respostas: true } });
    if (!l || !Array.isArray(l.respostas)) throw new ErroPlanilhador("Ainda não há leitura do ProStake: clique em Atualizar com o ProStake ligado.");
    respostas = l.respostas;
    lidaEm = l.lidaEm;
  }
  const leitura = lerRedeProstake(respostas, await planilhasConferir(db), await planilhasPlanilhar(db));
  const destinos = leitura.destinos ?? [];
  const lidasSemVip = (leitura.todas ?? destinos).filter((x) => !ehPlanilhaVip(x.nome));
  const casarCom = { USD: new Set(lidasSemVip.filter((x) => x.moeda === "USD").map((x) => x.id)), BRL: new Set(lidasSemVip.filter((x) => x.moeda === "BRL").map((x) => x.id)) };
  const mapa = await lerContas(db);
  const jaVem = new Set(pedido.casas.map((c) => c.casaId));
  const todasGuardadas = (await entradasDosOutrosPerfis(db, mapa)).filter((g) => !jaVem.has(g.casaId));
  const guardadas = todasGuardadas.length ? soContasNoAtualizar(todasGuardadas, await db.casa.findMany({ where: { id: { in: todasGuardadas.map((g) => g.casaId) }, arquivada: false }, select: { id: true, incluirNoAtualizar: true } })) : [];
  for (const g of guardadas) {
    const v = validarEntradas(g.entradas);
    avisos.push(...v.avisos);
    pedido.casas.push({ casaId: g.casaId, entradas: v.boas });
  }
  const vistos = /* @__PURE__ */ new Map();
  for (const c of pedido.casas) {
    const antes2 = c.entradas.length;
    c.entradas = c.entradas.filter((e) => vistos.has(e.id) && vistos.get(e.id) !== c.casaId ? false : (vistos.set(e.id, c.casaId), true));
    if (c.entradas.length < antes2) avisos.push(`${antes2 - c.entradas.length} aposta(s) apareceram em duas contas e ficaram só na primeira (confira se alguma conta foi lida logada na outra).`);
  }
  const ids = [...new Set(pedido.casas.map((c) => c.casaId))];
  const casasDb = await db.casa.findMany({ where: { id: { in: ids }, arquivada: false }, select: { id: true, nome: true, moeda: true, planilhaProstake: true, leitor: true } });
  const antiga = !!lidaEm && agora.getTime() - lidaEm.getTime() > PROSTAKE_VALIDADE_MS;
  const porCasa = [];
  for (const c of pedido.casas) {
    const db1 = casasDb.find((x) => x.id === c.casaId);
    if (!db1) {
      if (c.entradas.length) avisos.push(`Uma casa da leitura não existe mais na extensão (ou está arquivada): ${c.entradas.length} aposta(s) fora.`);
      continue;
    }
    const leitorCasa = db1.leitor ?? leitorDasEntradas(c.entradas);
    if (c.entradas.some((e) => e.id.startsWith(PREFIXO_RESOLVIDA))) {
      const idsApp = leitorCasa === "oddsturbo" ? (await db.movimentacao.findMany({ where: { casaId: db1.id, tipo: "APOSTA", idExterno: { startsWith: "oddsturbo:" } }, select: { idExterno: true } })).map((m) => m.idExterno) : [];
      c.entradas = ligarResolvidas(c.entradas, (e) => e.id, idsApp, (e, par) => ({ ...e, id: par.idAberta, retorno: par.retorno, ...e.planilhar ? { planilhar: { ...e.planilhar, odd: par.odd } } : {} }));
    }
    const estimadas = c.entradas.filter((e) => e.planilhar?.inicioEstimado).map((e) => e.id);
    const datasGuardadas = estimadas.length ? new Map((await db.movimentacao.findMany({ where: { casaId: db1.id, tipo: "APOSTA", idExterno: { in: estimadas } }, select: { idExterno: true, data: true } })).map((m) => [m.idExterno, m.data.toISOString()])) : /* @__PURE__ */ new Map();
    porCasa.push({ casa: { id: db1.id, nome: db1.nome, moeda: db1.moeda, planilha: db1.planilhaProstake, leitor: leitorCasa }, entradas: estimadas.length ? trocarInicioEstimado(c.entradas, datasGuardadas, { manterLeitura: leitorCasa === "oddsturbo" }) : c.entradas });
    const g = guardadas.find((x) => x.casaId === c.casaId);
    if (g) {
      const quando = new Date(Date.parse(g.lidaEm) - 3 * 36e5).toISOString();
      const velha = agora.getTime() - Date.parse(g.lidaEm) > ENTRADAS_VALIDADE_MS;
      avisos.push(`${db1.nome}: apostas da leitura de ${quando.slice(8, 10)}/${quando.slice(5, 7)} ${quando.slice(11, 16)} no perfil "${g.perfil}"${velha ? ` — leitura antiga, rode o Atualizar tudo no perfil "${g.perfil}" antes de gravar` : ""}.`);
    }
  }
  const p = previaPlanilhador(porCasa, leitura.apostas, (c) => planilhaDaCasa({ id: c.id, nome: c.nome, moeda: c.moeda, planilha: c.planilha, dataEhJogo: false }, destinos), { desde, agora: agora.getTime(), casarCom, respostas: Object.fromEntries(Object.entries(await lerRespostas(db)).map(([k, v]) => [k, v.r])) });
  const brl = (m) => m === "BRL" ? "R$" : "US$";
  let conferirLista;
  const cm = pedidoBruto.conferirModo;
  if (cm) {
    const padrao2 = new Set(destinos.filter((x) => !ehPlanilhaVip(x.nome)).map((x) => x.id));
    const marcadas = new Set(cm.planilhas ?? [...padrao2]);
    const escolhidas = new Map(lidasSemVip.filter((x) => marcadas.has(x.id)).map((x) => [x.id, x.moeda]));
    const casasEm = cm.casasLidasEm ? Date.parse(cm.casasLidasEm) : agora.getTime();
    const lidaPorCasa = /* @__PURE__ */ new Map();
    for (const pc of porCasa) {
      const g = guardadas.find((x) => x.casaId === pc.casa.id);
      const k = casaProstake(pc.casa.nome).toLowerCase();
      const ms2 = g ? Date.parse(g.lidaEm) : casasEm;
      lidaPorCasa.set(k, Math.min(lidaPorCasa.get(k) ?? Infinity, ms2));
    }
    const r = conferirPlanilhas(p, leitura.apostas, { planilhas: escolhidas, de: cm.de, ate: cm.ate, planilhaDe: (e) => {
      const c = porCasa.find((x) => x.casa.nome === e.casa)?.casa;
      return c ? planilhaDaCasa({ id: c.id, nome: c.nome, moeda: c.moeda, planilha: c.planilha, dataEhJogo: false }, destinos)?.id ?? null : null;
    }, lidaEm: (casa) => lidaPorCasa.get(casaProstake(casa).toLowerCase()), agora: agora.getTime(), planilhaPorId: (id) => lidasSemVip.find((x) => x.id === id) ?? null });
    conferirLista = { ...r, de: cm.de, ate: cm.ate, planilhas: lidasSemVip.map((x) => ({ id: x.id, nome: x.nome, moeda: x.moeda, marcada: marcadas.has(x.id) })) };
  }
  const corrigir = [];
  const semPatch = [];
  for (const c of p.corrigir) {
    const r = patchResultado(c, lidasSemVip.find((x) => x.id === c.linha.planilhaId) ?? null);
    if ("duvida" in r) semPatch.push({ id: c.entrada.id, casa: c.entrada.casa, motivo: "SEM_DADOS", texto: `${c.linha.evento}: ${r.duvida}` });
    else corrigir.push({ c, patch: r.patch });
  }
  const antes = p.fora.filter((f) => f.motivo === "ANTES_DO_INICIO").length;
  const semPlanilha = /* @__PURE__ */ new Map();
  for (const f of p.fora.filter((x) => x.motivo === "SEM_PLANILHA")) {
    const g = semPlanilha.get(f.entrada.casa) ?? semPlanilha.set(f.entrada.casa, { id: f.entrada.id, n: 0, texto: f.texto }).get(f.entrada.casa);
    g.n++;
  }
  const perguntasPlanilha = [...semPlanilha].map(([casa, g]) => ({ id: g.id, casa, texto: /^nenhuma planilha/.test(g.texto) ? `${g.n} aposta(s) sem planilha definida (${g.texto}). Escolha a planilha desta conta em Configurações → Planilhas do ProStake; até lá não vai para nenhuma` : `${g.n} aposta(s) fora: ${g.texto} (confira a unidade da planilha no ProStake)` }));
  const idsNaPrevia = idsVistosNaPrevia(p);
  for (const c of corrigir) idsNaPrevia.add(c.c.entrada.id);
  const foraDaPagina = apostasForaDaPagina((await ultimaLeituraProstake(db).catch(() => null))?.relatorio, idsNaPrevia, desde);
  return { prostakeLidoEm: lidaEm?.toISOString() ?? null, prostakeAntigo: antiga, desde: new Date(desde).toISOString(), planilhas: destinos.map((x) => ({ id: x.id, nome: x.nome, moeda: x.moeda })), novas: p.novas.sort((a, b) => a.linha.betDate.localeCompare(b.linha.betDate)).map((n2) => ({ id: n2.entrada.id, casa: n2.entrada.casa, linha: n2.linha, gravar: corpoAddBet(n2.linha), ...esporteAConfirmar(n2.entrada) ? { confirmarEsporte: true } : {} })), perguntas: [...p.perguntas.map((q) => ({ id: q.entrada.id, casa: q.entrada.casa, texto: q.texto, responder: true })), ...perguntasPlanilha], respondidas: p.respondidas.length, fora: p.fora.filter((f) => f.motivo !== "ANTES_DO_INICIO" && f.motivo !== "SEM_PLANILHA").map((f) => ({ id: f.entrada.id, casa: f.entrada.casa, motivo: f.motivo, texto: f.texto, jogo: textoDoJogo(f.entrada.planilhar), valor: `${brl(f.entrada.moeda)} ${f.entrada.valor.toFixed(2)}`, quantia: f.entrada.valor, moeda: f.entrada.moeda, data: f.entrada.planilhar?.inicio ?? null, odd: f.entrada.planilhar?.odd ?? null, multipla: f.entrada.planilhar?.multipla === true, ...f.entrada.aberta ? {} : { encerrada: true }, partes: f.entrada.planilhar ? partesDoJogo(f.entrada.planilhar) : null })), antesDoInicio: antes, jaNaPlanilha: p.jaNaPlanilha.length, corrigir: corrigir.map(({ c, patch: patch2 }) => ({ id: c.entrada.id, casa: c.entrada.casa, linhaId: c.linha.id, planilhaId: c.linha.planilhaId, evento: c.linha.evento, mercado: c.linha.mercado, valor: c.linha.valor, odd: c.odd ?? c.linha.odd, data: c.linha.data, moeda: c.entrada.moeda, result: c.result, profitLoss: c.profitLoss, betAmount: c.betAmount, notes: c.notes, gravar: { id: c.linha.id, patch: patch2 } })), dados: p.dados.map((x) => ({ id: x.entrada.id, casa: x.entrada.casa, linhaId: x.linha.id, planilhaId: x.linha.planilhaId, moeda: x.entrada.moeda, antes: { evento: x.linha.evento, mercado: x.linha.mercado, data: x.linha.data, valor: x.linha.valor, odd: x.linha.odd }, patch: x.patch, gravar: { id: x.linha.id, trava: { event_name: x.linha.evento, market: x.linha.mercado }, patch: x.patch } })), duvidas: [...p.duvidas.map((d) => ({ id: d.entrada.id, casa: d.entrada.casa, motivo: d.motivo, texto: d.texto })), ...semPatch, ...p.avisosLinha], pendentesAbertas: p.pendentesAbertas, ...conferirLista ? { conferirLista } : {}, ...pedidoBruto.conferir ? { conferencia: conferirGravadas(pedidoBruto.conferir, p.jaNaPlanilha, leitura.apostas) } : {}, avisos: [...leitura.avisos, ...avisos, ...p.avisos], foraDaPagina, porCasa: resumoPorCasa(porCasa, p, (id) => lidasSemVip.find((x) => x.id === id)?.nome ?? destinos.find((x) => x.id === id)?.nome ?? null) };
}
var dynamic10 = "force-dynamic";
var maxDuration4 = 60;
async function POST9(req) {
  const corpo9 = await req.json().catch(() => null);
  const p = PEDIDO_PLANILHADOR.safeParse(corpo9);
  const registro = registroValido(corpo9?.registro);
  if (!p.success) {
    if (registro) await guardarRegistro(prisma, registro);
    return NextResponse.json({ error: "Leitura das casas inválida para o planilhador." }, { status: 400 });
  }
  try {
    const previa = await previaDoPlanilhador(prisma, p.data);
    if (registro) await guardarRegistro(prisma, registro, resultadoDaPrevia(previa));
    if (previa.conferencia) await guardarConferencia(prisma, previa.conferencia, corpo9.semAba === true);
    const conferenciaRefeita = previa.conferencia ? await refazerDepoisDoGravar(prisma, p.data.respostas, previa.conferencia, /* @__PURE__ */ new Date(), async () => (await cotacaoSeNecessario(prisma, obterCotacao))?.valor ?? null) : false;
    return NextResponse.json(previa.conferencia ? { ...previa, conferenciaRefeita } : previa);
  } catch (e) {
    if (registro) await guardarRegistro(prisma, registro);
    if (e instanceof ErroPlanilhador || e instanceof FalhaLeitura) return NextResponse.json({ error: e.message }, { status: 422 });
    throw e;
  }
}
var route_exports13 = {};
__export(route_exports13, { POST: () => POST10, dynamic: () => dynamic11 });
init_define_process_env();
var dynamic11 = "force-dynamic";
async function POST10(req) {
  const registro = registroValido((await req.json().catch(() => null))?.registro);
  if (!registro) return NextResponse.json({ error: "Registro inválido." }, { status: 400 });
  return await guardarRegistro(prisma, registro) ? NextResponse.json({ ok: true }, { status: 201 }) : NextResponse.json({ error: "Não guardei." }, { status: 500 });
}
var route_exports14 = {};
__export(route_exports14, { GET: () => GET8, PATCH: () => PATCH2 });
init_define_process_env();
var corpo5 = external_exports.object({ bancaBase: external_exports.number().finite().positive().max(1e9).optional(), abrirMes: external_exports.number().finite().optional(), saldoBanco: external_exports.number().finite().optional(), apostasPendentes: external_exports.number().finite().optional(), saquesEmTransito: external_exports.number().finite().optional(), diasParaAlertaPendente: external_exports.number().int().min(0).max(365).optional(), temaEscuro: external_exports.boolean().optional() });
async function GET8() {
  const config = await prisma.configuracao.findUnique({ where: { id: "singleton" } });
  return NextResponse.json(config);
}
async function refazer() {
  try {
    const c = await cotacaoSeNecessario(prisma, obterCotacao);
    await refazerConferencia(prisma, /* @__PURE__ */ new Date(), c?.valor ?? null);
  } catch (e) {
    console.error("Conferência não refeita depois de mudar banco/banca base:", e);
  }
}
async function PATCH2(req) {
  const p = corpo5.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  const { bancaBase, abrirMes, ...resto } = p.data;
  if (abrirMes != null) {
    const motivo = await confirmarAbertura(prisma, abrirMes);
    if (motivo) return NextResponse.json({ error: motivo }, { status: 409 });
    await refazer();
    return NextResponse.json({ ok: true });
  }
  const atual = resto.apostasPendentes != null ? await prisma.configuracao.findUnique({ where: { id: "singleton" }, select: { saldoBanco: true } }) : null;
  const digitou = resto.saldoBanco != null && (!atual || Number(atual.saldoBanco) !== resto.saldoBanco);
  const body = { ...resto, ...digitou ? { bancoAtualizadoEm: /* @__PURE__ */ new Date() } : {} };
  if (bancaBase != null) await trocarBancaBase(prisma, bancaBase);
  const config = await prisma.configuracao.upsert({ where: { id: "singleton" }, update: body, create: { id: "singleton", ...body } });
  if (bancaBase != null || resto.saldoBanco != null) await refazer();
  return NextResponse.json(config);
}
var route_exports15 = {};
__export(route_exports15, { GET: () => GET9, POST: () => POST11, dynamic: () => dynamic12 });
init_define_process_env();
init_define_process_env();
var TRES_HORAS2 = 3 * 36e5;
var DIA2 = 24 * 36e5;
function inicioDaConta(desde, agora = /* @__PURE__ */ new Date()) {
  if (!desde) return new Date(Math.floor((agora.getTime() - TRES_HORAS2) / DIA2) * DIA2 + TRES_HORAS2);
  if (desde.getTime() > agora.getTime()) throw new Error("A data de início da conta não pode estar no futuro.");
  return desde;
}
var casaSchema = external_exports.object({ nome: external_exports.string().min(1), logoUrl: external_exports.string().url().optional().nullable(), saldoAtual: external_exports.number().finite().nonnegative().default(0), status: external_exports.enum(["ATIVA", "ZERADA", "EM_PAUSA", "BLOQUEADA", "EM_VERIFICACAO"]).default("ATIVA"), favorita: external_exports.boolean().default(false), observacoes: external_exports.string().optional().nullable(), loginUsuario: external_exports.string().optional().nullable(), emailUtilizado: external_exports.string().optional().nullable(), titular: external_exports.string().optional().nullable(), limitacao: external_exports.enum(["NORMAL", "LIMITADA"]).default("NORMAL"), moeda: external_exports.enum(["BRL", "USD"]).default("BRL"), categoriaId: external_exports.string().optional().nullable().transform((val) => val === "" ? null : val), incluirNoAtualizar: external_exports.boolean().optional(), desde: external_exports.coerce.date().optional() });
var dynamic12 = "force-dynamic";
async function GET9() {
  const cotacao = await cotacaoSeNecessario(prisma, obterCotacao);
  const casas = await casasComMetricas(prisma, cotacao?.valor ?? null);
  return NextResponse.json(casas);
}
async function POST11(req) {
  const body = await req.json();
  const parsed = casaSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const { desde, ...campos } = parsed.data;
  let inicio;
  try {
    inicio = inicioDaConta(desde);
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Data inválida" }, { status: 400 });
  }
  const data = { ...campos, categoriaId: campos.categoriaId === "" ? null : campos.categoriaId, ultimaAtualizacao: /* @__PURE__ */ new Date() };
  const casa = await prisma.$transaction(async (tx) => {
    const nova = await tx.casa.create({ data });
    await tx.movimentacao.create({ data: { casaId: nova.id, tipo: "SALDO_INICIAL", valor: nova.saldoAtual, data: inicio, descricao: "Saldo no início da conta" } });
    await tx.historico.create({ data: { casaId: nova.id, valorAnterior: 0, valorNovo: nova.saldoAtual, diferenca: nova.saldoAtual, tipo: "CADASTRO" } });
    return nova;
  });
  return NextResponse.json(casa, { status: 201 });
}
var route_exports16 = {};
__export(route_exports16, { DELETE: () => DELETE, PATCH: () => PATCH3 });
init_define_process_env();
var updateSchema = external_exports.object({ nome: external_exports.string().min(1).optional(), logoUrl: external_exports.string().url().optional().nullable(), saldoAtual: external_exports.number().optional(), status: external_exports.enum(["ATIVA", "ZERADA", "EM_PAUSA", "BLOQUEADA", "EM_VERIFICACAO"]).optional(), favorita: external_exports.boolean().optional(), observacoes: external_exports.string().optional().nullable(), loginUsuario: external_exports.string().optional().nullable(), emailUtilizado: external_exports.string().optional().nullable(), titular: external_exports.string().optional().nullable(), moeda: external_exports.enum(["BRL", "USD"]).optional(), limitacao: external_exports.enum(["NORMAL", "LIMITADA"]).optional(), categoriaId: external_exports.string().optional().nullable().transform((val) => val === "" ? null : val), incluirNoAtualizar: external_exports.boolean().optional(), arquivada: external_exports.boolean().optional(), leitor: external_exports.string().trim().min(1).max(40).optional().nullable(), leituraDesde: external_exports.coerce.date().optional().nullable(), tipo: external_exports.enum(["ATUALIZACAO_INDIVIDUAL", "ATUALIZACAO_RAPIDA", "ATUALIZACAO_EM_MASSA"]).optional() });
async function PATCH3(req, { params }) {
  const { id } = await params;
  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const usuarioId = await usuarioAtual();
  const r = await prisma.$transaction(async (tx) => {
    const travada = await tx.$queryRaw`SELECT id FROM "Casa" WHERE id = ${id} FOR UPDATE`;
    if (travada.length === 0) return { status: 404, error: "Casa não encontrada" };
    const casaAtual = await tx.casa.findUniqueOrThrow({ where: { id } });
    if (parsed.data.moeda && parsed.data.moeda !== casaAtual.moeda && !await podeTrocarMoeda(tx, id)) {
      return { status: 409, error: "Não é possível trocar a moeda: a casa já tem movimentações além do saldo inicial." };
    }
    const { tipo, arquivada, ...data } = parsed.data;
    if (arquivada !== void 0) await arquivarCasas(tx, [id], arquivada, usuarioId);
    const houveMudancaSaldo = data.saldoAtual !== void 0 && Number(data.saldoAtual) !== Number(casaAtual.saldoAtual);
    Object.assign(data, await registrarTrocaDeStatus(tx, casaAtual, data, usuarioId));
    const casa = await tx.casa.update({ where: { id }, data: { ...data, ...houveMudancaSaldo ? { ultimaAtualizacao: /* @__PURE__ */ new Date() } : {} } });
    if (houveMudancaSaldo) {
      await tx.historico.create({ data: { casaId: id, valorAnterior: casaAtual.saldoAtual, valorNovo: casa.saldoAtual, diferenca: Number(casa.saldoAtual) - Number(casaAtual.saldoAtual), tipo: tipo || "ATUALIZACAO_INDIVIDUAL" } });
    }
    return { status: 200, casa };
  });
  if (r.status !== 200) return NextResponse.json({ error: r.error }, { status: r.status });
  return NextResponse.json(r.casa);
}
async function DELETE(_req, { params }) {
  const { id } = await params;
  try {
    await prisma.casa.delete({ where: { id } });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2003") {
      return NextResponse.json({ error: "Essa casa aparece em reconciliações antigas e não pode ser apagada. Marque-a como Zerada ou Em pausa." }, { status: 409 });
    }
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
      return NextResponse.json({ error: "Casa não encontrada" }, { status: 404 });
    }
    throw e;
  }
  return NextResponse.json({ ok: true });
}
var route_exports17 = {};
__export(route_exports17, { GET: () => GET10, dynamic: () => dynamic13 });
init_define_process_env();
var dynamic13 = "force-dynamic";
async function GET10(req) {
  const contar = new URL(req.url).searchParams.get("contar") === "1";
  return responder(() => contar ? servicoLeituras.contarEntrada() : servicoLeituras.listarEntrada());
}
var route_exports18 = {};
__export(route_exports18, { POST: () => POST12 });
init_define_process_env();
async function POST12(req) {
  return responder(async () => servicoLeituras.aprovar(await lerJson(req), await usuarioAtual()));
}
var route_exports19 = {};
__export(route_exports19, { POST: () => POST13 });
init_define_process_env();
async function POST13(_req, { params }) {
  const { id } = await params;
  return responder(() => servicoLeituras.ignorar(id));
}
var route_exports20 = {};
__export(route_exports20, { GET: () => GET11, PATCH: () => PATCH4, dynamic: () => dynamic14 });
init_define_process_env();
var dynamic14 = "force-dynamic";
async function casasDoApp() {
  const cot = await cotacaoSeNecessario(prisma, obterCotacao);
  return (await casasComMetricas(prisma, cot?.valor ?? null)).map((c) => ({ id: c.id, nome: c.nome, moeda: c.moeda, arquivada: c.arquivada, status: c.status, incluirNoAtualizar: c.incluirNoAtualizar, leitor: c.leitor, ultimaLeituraEm: c.ultimaLeituraSaldoEm ?? c.ultimaAtualizacao ?? null, total: totaisCasa(c.saldoAtual, c.metricas).total }));
}
async function GET11() {
  try {
    const [casas, mapa] = await Promise.all([casasDoApp(), lerContas(prisma)]);
    return NextResponse.json({ contas: linhasDeContas(casas, mapa) });
  } catch (e) {
    if (e instanceof CotacaoIndisponivel) return NextResponse.json({ error: e.message }, { status: 503 });
    return jsonDoErro(e, "Erro ao listar as contas");
  }
}
var patch = external_exports.object({ casaId: external_exports.string().min(1).max(40), perfil: external_exports.string().max(60).nullable().optional(), encerrada: external_exports.boolean().optional(), forcar: external_exports.boolean().optional() });
async function PATCH4(req) {
  const p = patch.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  try {
    const r = await alterarConta(prisma, p.data.casaId, p.data, async () => (await casasDoApp()).find((c) => c.id === p.data.casaId)?.total ?? 0);
    return NextResponse.json(r);
  } catch (e) {
    if (e instanceof ErroConta) return NextResponse.json({ error: e.message }, { status: e.status });
    if (e instanceof CotacaoIndisponivel) return NextResponse.json({ error: e.message }, { status: 503 });
    return jsonDoErro(e, "Erro ao mudar a conta");
  }
}
var route_exports21 = {};
__export(route_exports21, { GET: () => GET12, POST: () => POST14, dynamic: () => dynamic15 });
init_define_process_env();
var dynamic15 = "force-dynamic";
var casasAtivas = () => prisma.casa.findMany({ where: { arquivada: false }, select: { id: true, nome: true, moeda: true }, orderBy: { nome: "asc" } });
async function GET12() {
  const [retidos, casas] = await Promise.all([retidosDasCasas(prisma), casasAtivas()]);
  return NextResponse.json({ retidos, casas });
}
var corpo6 = external_exports.object({ casaId: external_exports.string().min(1).max(40), valor: external_exports.number().min(0).max(1e7) });
async function POST14(req) {
  const p = corpo6.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  try {
    const retidos = await gravarRetidoERefazer(prisma, p.data.casaId, p.data.valor, /* @__PURE__ */ new Date(), async () => (await cotacaoSeNecessario(prisma, obterCotacao))?.valor ?? null);
    return NextResponse.json({ retidos, casas: await casasAtivas() });
  } catch (e) {
    if (e instanceof ErroRetido) return NextResponse.json({ error: e.message }, { status: 422 });
    return jsonDoErro(e, "Erro ao gravar o saldo retido");
  }
}
var route_exports22 = {};
__export(route_exports22, { GET: () => GET13, PATCH: () => PATCH5, PUT: () => PUT2, dynamic: () => dynamic16 });
init_define_process_env();
var dynamic16 = "force-dynamic";
async function GET13() {
  return NextResponse.json(await telaPlanilhas(prisma));
}
var nomes = external_exports.array(external_exports.string().trim().min(1).max(80)).max(20);
async function PUT2(req) {
  const p = external_exports.object({ conferir: nomes.optional(), planilhar: nomes.optional() }).safeParse(await req.json().catch(() => null));
  if (!p.success || !p.data.conferir && !p.data.planilhar) return NextResponse.json({ error: "Escolha inválida." }, { status: 400 });
  try {
    await salvarPlanilhas(prisma, p.data);
  } catch (e) {
    if (e instanceof ErroEscolha) return NextResponse.json({ error: e.message }, { status: 400 });
    throw e;
  }
  return NextResponse.json(await telaPlanilhas(prisma));
}
async function PATCH5(req) {
  const p = external_exports.object({ casaId: external_exports.string().min(1).max(40), planilha: external_exports.string().trim().max(80).nullable() }).safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Escolha inválida." }, { status: 400 });
  try {
    await escolherPlanilhaDaCasa(prisma, p.data.casaId, p.data.planilha);
  } catch (e) {
    if (e instanceof ErroEscolha) return NextResponse.json({ error: e.message }, { status: 400 });
    throw e;
  }
  return NextResponse.json(await telaPlanilhas(prisma));
}
var route_exports23 = {};
__export(route_exports23, { POST: () => POST15, dynamic: () => dynamic17 });
init_define_process_env();
var dynamic17 = "force-dynamic";
var corpo7 = external_exports.object({ perfil: external_exports.string().min(1).max(60), lidaEm: external_exports.string().datetime({ offset: true }), casas: external_exports.array(external_exports.object({ casaId: external_exports.string().min(1).max(40), entradas: external_exports.array(external_exports.unknown()).max(3e3) })).min(1).max(40) });
async function POST15(req) {
  const p = corpo7.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  try {
    return NextResponse.json(await guardarEntradas(prisma, p.data.perfil, p.data.lidaEm, p.data.casas));
  } catch (e) {
    if (e instanceof ErroConta) return NextResponse.json({ error: e.message }, { status: e.status });
    return jsonDoErro(e, "Erro ao guardar as apostas");
  }
}
var route_exports24 = {};
__export(route_exports24, { POST: () => POST16, dynamic: () => dynamic18 });
init_define_process_env();
var dynamic18 = "force-dynamic";
var corpo8 = external_exports.object({ id: external_exports.string().min(1).max(120), resposta: external_exports.enum(["mesma", "outra"]).nullable() });
async function POST16(req) {
  const p = corpo8.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  try {
    return NextResponse.json(await gravarResposta(prisma, p.data.id, p.data.resposta));
  } catch (e) {
    return jsonDoErro(e, "Erro ao gravar a resposta");
  }
}
var json = (dados, status = 200) => Response.json(dados, { status });
var cotacaoAgora = () => cotacaoSeNecessario(prisma, obterCotacao).then((c) => c?.valor ?? null, () => null);
var TIPO_MANUAL = "AMIGOS_LUCRO";
var PLANILHA_MANUAL = "Minha planilha";
var lerManual = async () => {
  const l = await prisma.backup.findFirst({ where: { tipo: TIPO_MANUAL } });
  return l ? JSON.parse(l.arquivoUrl) : null;
};
async function gravarManual(v) {
  await prisma.backup.deleteMany({ where: { tipo: TIPO_MANUAL } });
  if (v) await prisma.backup.create({ data: { tipo: TIPO_MANUAL, arquivoUrl: JSON.stringify(v) } });
}
var mesAgora = () => new Date(Date.now() - 3 * 36e5).toISOString().slice(0, 7);
var linha = (id, quando, criada, lucro) => ({ id: `manual-${id}`, bet_date: quando, created_at: criada, updated_at: criada, bookmaker: "", event_name: "Bônus lucro informado", market: "", odds: 1, bet_amount: 0, result: "green", profit_loss: lucro, bankroll_id: "manual", currency: "BRL", units_bet: 0, commission: 0 });
var fimDoAnterior = (mes) => new Date(Date.parse(`${mes}-01T03:00:00.000Z`) - 6e4).toISOString();
var mesAntes = (mes) => fimDoAnterior(mes).slice(0, 7);
function respostasManuais(m) {
  const agora = (/* @__PURE__ */ new Date()).toISOString();
  const lucro = m.mes === mesAgora() ? m.lucro : 0;
  return [{ operacao: "prostake:planilhas", corpo: [{ id: "manual", name: PLANILHA_MANUAL, currency: "BRL", unit_type: "monetary", unit_value: 1, initial_bankroll: 0, is_deleted: false }] }, { operacao: "prostake:apostas", corpo: [linha("lucro", agora, agora, lucro), ...m.anterior ? [linha("anterior", fimDoAnterior(m.mes), m.anterior.em, m.anterior.lucro), ...m.anterior.ajuste ? [linha("ajuste", fimDoAnterior(m.mes), m.anterior.ajusteEm, m.anterior.ajuste)] : []] : []] }];
}
async function conferirManual(lista2 = null) {
  const m = await lerManual();
  if (!m || m.mes !== mesAgora()) return null;
  const ultima2 = lista2 ? null : await prisma.prostakeLeitura.findFirst({ orderBy: { lidaEm: "desc" }, select: { relatorio: true } });
  const naoLidas = lista2 ?? ultima2?.relatorio?.naoLidas ?? [];
  return conferirLeituraProstake(prisma, respostasManuais(m), /* @__PURE__ */ new Date(), await cotacaoAgora(), void 0, void 0, naoLidas);
}
var reais2 = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
async function ajustarQuadro(p) {
  const m = await lerManual();
  const q = p?.conferencia;
  if (!m || !q || !Array.isArray(q.linhas)) return { ...p, planilhaManual: m };
  const atual = m.mes === mesAgora();
  q.linhas = q.linhas.map((l) => l.chave === "lucro" ? { ...l, ok: atual, texto: atual ? `lucro informado por você: ${reais2(m.lucro)}` : "informe o lucro deste mês na sua planilha" } : l);
  const ruins = q.linhas.filter((l) => !l.ok).length;
  q.ok = ruins === 0;
  q.frase = ruins === 0 ? "Tudo bate com a planilha ✓" : ruins === 1 ? "1 coisa para ver" : `${ruins} coisas para ver`;
  return { ...p, planilhaManual: m };
}
var extras = { "POST /api/amigos/planilhas": async (req) => {
  const p = external_exports.object({ respostas: external_exports.array(external_exports.object({ operacao: external_exports.string().max(60), corpo: external_exports.unknown().optional(), falhou: external_exports.boolean().optional() })).max(50) }).safeParse(await req.json());
  if (!p.success) return json({ error: "Leitura da planilha inválida." }, 400);
  try {
    const lidas = lerRedeProstake(p.data.respostas, []).planilhas.map((x) => ({ id: x.id, nome: x.nome, moeda: x.moeda }));
    return json({ planilhas: lidas });
  } catch (e) {
    return json({ error: e.message }, 422);
  }
}, "GET /api/amigos/estado": async () => {
  const [escolhidas, cs, manual] = await Promise.all([planilhasEscolhidas(prisma), prisma.casa.findMany({ where: { arquivada: false }, select: { id: true, nome: true, moeda: true, planilhaProstake: true }, orderBy: { nome: "asc" } }), lerManual()]);
  return json({ escolhidas, casas: cs, manual, virou: !!manual && manual.mes === mesAntes(mesAgora()) });
}, "POST /api/amigos/casa-planilha": async (req) => {
  const p = external_exports.object({ casaId: external_exports.string().max(64), planilha: external_exports.string().max(80).nullable() }).safeParse(await req.json());
  if (!p.success) return json({ error: "Dados inválidos." }, 400);
  await prisma.casa.update({ where: { id: p.data.casaId }, data: { planilhaProstake: p.data.planilha || null } });
  return json({ ok: true });
}, "POST /api/amigos/lucro": async (req) => {
  const p = external_exports.object({ lucro: external_exports.number().finite().nullable(), lucroAnterior: external_exports.number().finite().optional() }).safeParse(await req.json());
  if (!p.success) return json({ error: "Digite o lucro do mês, ex.: 1.250,00" }, 400);
  const ligado = p.data.lucro != null;
  const era = await lerManual();
  const em = (/* @__PURE__ */ new Date()).toISOString();
  let anterior = era?.mes === mesAgora() ? era.anterior : void 0;
  if (era && era.mes === mesAntes(mesAgora())) {
    const ajuste = p.data.lucroAnterior != null ? Math.round((p.data.lucroAnterior - era.lucro) * 100) / 100 : 0;
    anterior = { lucro: era.lucro, em: era.em, ...ajuste ? { ajuste, ajusteEm: em } : {} };
  }
  await gravarManual(ligado ? { lucro: p.data.lucro, mes: mesAgora(), em, ...anterior ? { anterior } : {} } : null);
  const atuais = await planilhasEscolhidas(prisma);
  const nova = ligado ? [PLANILHA_MANUAL] : atuais.filter((n2) => n2 !== PLANILHA_MANUAL);
  await prisma.configuracao.upsert({ where: { id: "singleton" }, update: { prostakePlanilhas: nova }, create: { id: "singleton", prostakePlanilhas: nova } });
  const temFoto = await prisma.snapshot.count() + await prisma.prostakeLeitura.count();
  if (ligado && temFoto) await conferirManual().catch((e) => console.error("Conferência com o lucro informado:", e));
  return json({ ok: true });
}, "GET /api/amigos/conferencia": async () => json(await prisma.prostakeLeitura.findFirst({ orderBy: { lidaEm: "desc" }, select: { lidaEm: true, relatorio: true } })), "GET /api/amigos/copia": async () => json({ formato: "banca-local", versao: 1, em: (/* @__PURE__ */ new Date()).toISOString(), tabelas: await prisma.$exportar().catch(lerCru) }), "POST /api/amigos/copia": async (req) => {
  const c = await req.json();
  if (c?.formato !== "banca-local" || c.versao !== 1 || !c.tabelas || !Array.isArray(c.tabelas.Casa) || !Array.isArray(c.tabelas.Configuracao)) return json({ error: "Este arquivo não é uma cópia desta extensão." }, 400);
  try {
    await prisma.$importar(c.tabelas);
  } catch (e) {
    return json({ error: String(e.message) }, 422);
  }
  return json({ ok: true });
}, "POST /api/amigos/apagar": async () => {
  await prisma.$importar({}, true);
  return json({ ok: true });
} };
var ROTAS = [["/api/extensao/painel", route_exports], ["/api/extensao/manuais", route_exports2], ["/api/extensao/tempos", route_exports3], ["/api/leituras", route_exports4], ["/api/leituras/previa", route_exports5], ["/api/leituras/stake", route_exports6], ["/api/leituras/roobet", route_exports7], ["/api/registro-leitura", route_exports8], ["/api/fechamento", route_exports9], ["/api/prostake", route_exports10], ["/api/prostake/outra-conta", route_exports11], ["/api/planilhador", route_exports12], ["/api/planilhador/registro", route_exports13], ["/api/config", route_exports14], ["/api/casas", route_exports15], ["/api/casas/:id", route_exports16], ["/api/entrada", route_exports17], ["/api/entrada/aprovar", route_exports18], ["/api/entrada/:id/ignorar", route_exports19], ["/api/contas", route_exports20], ["/api/extensao/saldo-retido", route_exports21], ["/api/prostake/planilhas", route_exports22], ["/api/planilhador/entradas", route_exports23], ["/api/planilhador/resposta", route_exports24]].map(([caminho, mod]) => ({ re: new RegExp(`^${caminho.replace(":id", "([^/]+)")}$`), mod }));
var DIA_RE = /^\d{4}-\d{2}-\d{2}$/;
async function fixarDesdePlanilhar() {
  if (DIA_RE.test((await chrome.storage.local.get("opcoes")).opcoes?.planilharDesde ?? "")) return null;
  const c = await prisma.casa.findFirst({ orderBy: { criadoEm: "asc" }, select: { criadoEm: true } });
  if (!c) return null;
  const dia = new Date(new Date(c.criadoEm).getTime() - 3 * 36e5).toISOString().slice(0, 10);
  const opcoes = (await chrome.storage.local.get("opcoes")).opcoes ?? {};
  if (DIA_RE.test(opcoes.planilharDesde ?? "")) return null;
  await chrome.storage.local.set({ opcoes: { ...opcoes, planilharDesde: dia } });
  return dia;
}
async function atender({ metodo = "GET", caminho, corpo: corpo9 }) {
  const url = new URL(caminho, "https://app.invalid");
  const req = new NextRequest(url.href, { method: metodo, headers: { "content-type": "application/json" }, ...corpo9 != null && metodo !== "GET" ? { body: corpo9 } : {} });
  let resp;
  try {
    const extra = extras[`${metodo} ${url.pathname}`];
    if (extra) resp = await extra(req);
    else {
      const rota = ROTAS.find((r) => r.re.test(url.pathname));
      const fn = rota?.mod[metodo];
      if (!fn) return { status: 404, corpo: JSON.stringify({ error: "Esta versão não tem essa função." }) };
      if (metodo === "POST" && ["/api/prostake", "/api/planilhador"].includes(url.pathname) && !(await planilhasEscolhidas(prisma)).length) return { status: 422, corpo: JSON.stringify({ error: "Escolha a planilha em Planilhas (janela da extensão)." }) };
      const id = rota.re.exec(url.pathname)[1];
      resp = await fn(req, { params: Promise.resolve(id ? { id: decodeURIComponent(id) } : {}) });
      if (resp.ok && metodo === "GET" && url.pathname === "/api/extensao/painel") resp = json(await ajustarQuadro(await resp.json()));
      if (resp.ok && metodo === "PATCH" && url.pathname === "/api/prostake") {
        const nomes2 = (await planilhasEscolhidas(prisma)).map((n2) => n2.trim().toLowerCase());
        for (const c of await prisma.casa.findMany({ where: { planilhaProstake: { not: null } }, select: { id: true, planilhaProstake: true } })) if (!nomes2.includes(c.planilhaProstake.trim().toLowerCase())) await prisma.casa.update({ where: { id: c.id }, data: { planilhaProstake: null } });
      }
      if (resp.ok && metodo === "POST" && url.pathname === "/api/casas") await fixarDesdePlanilhar().catch((e) => console.error("data do Planilhar:", e));
      if (resp.ok && metodo === "POST" && url.pathname === "/api/fechamento") await conferirManual(((await resp.clone().json()).casas ?? []).filter((c) => c.status === "NAO_CONFERIDA").map((c) => c.nome)).catch((e) => console.error("Conferência com o lucro informado:", e));
    }
  } catch (e) {
    console.error(`${metodo} ${url.pathname}:`, e);
    return { status: 500, corpo: JSON.stringify({ error: `Erro interno: ${String(e?.message ?? e).slice(0, 160)}` }) };
  }
  return { status: resp.status, corpo: await resp.text() };
}
export { atender, fixarDesdePlanilhar };
