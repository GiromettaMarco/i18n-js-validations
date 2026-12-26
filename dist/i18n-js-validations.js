// src/replies/message.ts
var e = class {
	key;
	replacements;
	trans;
	constructor(e, t) {
		this.key = e, t && (this.replacements = t);
	}
}, 
// src/replies/ruleReply.ts
t = class {
	rule;
	passed;
	message;
	constructor(e, t, n) {
		this.rule = e, this.passed = t, n !== void 0 && (this.message = n);
	}
}, 
// src/rules/validationRule.ts
n = class {
	strings;
	reply(n = "fail", r, i, a) {
		let o = n === "success", s = r !== void 0 && r !== "", c = this.getString(n, s, i);
		if (c === void 0) return new t(this.name, o);
		let l = s ? {
			label: r,
			...a
		} : a;
		return new t(this.name, o, new e(c, l));
	}
	replySuccess(e, t, n) {
		return this.reply("success", e, t, n);
	}
	replyFail(e, t, n) {
		return this.reply("fail", e, t, n);
	}
	getString(e = "fail", t = !1, n) {
		let r = t ? "withLabel" : "withoutLabel";
		if (this.strings?.[e]?.[r]) return n && this.strings[e][r][n] ? this.strings[e][r][n] : this.strings[e][r].default;
	}
}, 
// src/replies/validationReply.ts
r = class {
	replies = [];
	hasErrors = !1;
	errorMessages = [];
	clear() {
		this.hasErrors = !1, this.replies = [], this.errorMessages = [];
	}
	push(e) {
		return e.passed || (this.hasErrors = !0, e.message !== void 0 && this.errorMessages.push(e.message)), this.replies.push(e);
	}
}, 
// src/rules/alpha.ts
i = class extends n {
	name = "alpha";
	strings = { fail: {
		withLabel: {
			default: "The field :label can contain only alphabetic characters",
			"{}": "The field {label} can contain only alphabetic characters"
		},
		withoutLabel: { default: "This field can contain only alphabetic characters" }
	} };
	validate(e, t, n, r) {
		return (t.ascii ? /^[a-zA-Z]+$/u : /^[\p{L}\p{M}]+$/u).test(e) ? this.replySuccess(n, r) : this.replyFail(n, r);
	}
	callback(e, t, n, r) {
		if (typeof e != "string") return this.replyFail(n, r);
		let i = t[0] === "ascii";
		return this.validate(e, { ascii: i }, n, r);
	}
}, 
// src/rules/alphaDash.ts
a = class extends n {
	name = "alpha_dash";
	strings = { fail: {
		withLabel: {
			default: "The field :label can contain only alpha-numeric characters, dashes and underscores",
			"{}": "The field {label} can contain only alpha-numeric characters, dashes and underscores"
		},
		withoutLabel: { default: "This field can contain only alpha-numeric characters, dashes and underscores" }
	} };
	validate(e, t, n, r) {
		return (t.ascii ? /^[a-zA-Z0-9_-]+$/u : /^[\p{L}\p{M}\p{N}_-]+$/u).test(e) ? this.replySuccess(n, r) : this.replyFail(n, r);
	}
	callback(e, t, n, r) {
		let i = typeof e == "number" ? e.toString() : e;
		if (typeof i != "string") return this.replyFail(n, r);
		let a = t[0] === "ascii";
		return this.validate(i, { ascii: a }, n, r);
	}
}, 
// src/rules/alphaNum.ts
o = class extends n {
	name = "alpha_num";
	strings = { fail: {
		withLabel: {
			default: "The field :label can contain only alpha-numeric characters",
			"{}": "The field {label} can contain only alpha-numeric characters"
		},
		withoutLabel: { default: "This field can contain only alpha-numeric characters" }
	} };
	validate(e, t, n, r) {
		return (t.ascii ? /^[a-zA-Z0-9]+$/u : /^[\p{L}\p{M}\p{N}]+$/u).test(e) ? this.replySuccess(n, r) : this.replyFail(n, r);
	}
	callback(e, t, n, r) {
		let i = typeof e == "number" ? e.toString() : e;
		if (typeof i != "string") return this.replyFail(n, r);
		let a = t[0] === "ascii";
		return this.validate(i, { ascii: a }, n, r);
	}
}, 
// src/rules/equal.ts
s = class extends n {
	name = "equal";
	strings = { fail: {
		withLabel: {
			default: "The field :label does not match",
			"{}": "The field {label} does not match"
		},
		withoutLabel: { default: "This field does not match" }
	} };
	validate(e, t, n, r) {
		for (let i of t.comparison) if (i === e) return this.replySuccess(n, r);
		return this.replyFail(n, r);
	}
	callback(e, t, n, r) {
		if (t[0] === void 0) throw Error("A comparison value must be provided");
		let i = typeof e == "string" ? e : String(e);
		return this.validate(i, { comparison: t }, n, r);
	}
}, 
// src/rules/hexColor.ts
c = class extends n {
	name = "hex_color";
	strings = { fail: {
		withLabel: {
			default: "The field :label must be a valid color in hexadecimal format",
			"{}": "The field {label} must be a valid color in hexadecimal format"
		},
		withoutLabel: { default: "This field must be a valid color in hexadecimal format" }
	} };
	validate(e, t, n) {
		return typeof e == "string" && /^#(?:(?:[0-9a-f]{3}){1,2}|(?:[0-9a-f]{4}){1,2})$/i.test(e) ? this.replySuccess(t, n) : this.replyFail(t, n);
	}
}, 
// src/rules/integer.ts
l = class extends n {
	name = "integer";
	strings = { fail: {
		withLabel: {
			default: "The field :label must be an integer number",
			"{}": "The field {label} must be an integer number"
		},
		withoutLabel: { default: "This field must be an integer number" }
	} };
	validate(e, t, n) {
		return typeof e == "number" && Number.isInteger(e) || typeof e == "string" && /^[0-9.]+$/.test(e) && Number.isInteger(Number(e)) ? this.replySuccess(t, n) : this.replyFail(t, n);
	}
}, 
// src/rules/max.ts
u = class extends n {
	name = "max";
	strings = { fail: {
		withLabel: {
			default: "The field :label cannot be greater than :value",
			"{}": "The field {label} cannot be greater than {value}"
		},
		withoutLabel: {
			default: "This field cannot be greater than :value",
			"{}": "This field cannot be greater than {value}"
		}
	} };
	validate(e, t, n, r) {
		return e <= t.max ? this.replySuccess(n, r) : this.replyFail(n, r, { value: t.max.toString() });
	}
	callback(e, t, n, r) {
		if (t[0] === void 0) throw Error("A maximum value must be provided");
		if (typeof e != "number" && typeof e != "string") return this.replyFail(n, r);
		let i = Number(e);
		return isNaN(i) ? this.replyFail(n, r) : this.validate(i, { max: Number(t[0]) }, n, r);
	}
}, 
// src/rules/maxChars.ts
d = class extends n {
	name = "max_chars";
	strings = { fail: {
		withLabel: {
			default: "The field :label cannot be more than :value characters long",
			"{}": "The field {label} cannot be more than {value} characters long"
		},
		withoutLabel: {
			default: "This field cannot be more than :value characters long",
			"{}": "This field cannot be more than {value} characters long"
		}
	} };
	validate(e, t, n, r) {
		return e.length <= t.max ? this.replySuccess(n, r) : this.replyFail(n, r, { value: t.max.toString() });
	}
	callback(e, t, n, r) {
		if (t[0] === void 0) throw Error("A maximum value must be provided");
		if (typeof e == "boolean") return this.replyFail(n, r);
		let i = "";
		return typeof e == "number" ? i = e.toString() : typeof e == "string" && (i = e), this.validate(i, { max: parseInt(t[0]) }, n, r);
	}
}, 
// src/rules/min.ts
f = class extends n {
	name = "min";
	strings = { fail: {
		withLabel: {
			default: "The field :label cannot be smaller than :value",
			"{}": "The field {label} cannot be smaller than {value}"
		},
		withoutLabel: {
			default: "This field cannot be smaller than :value",
			"{}": "This field cannot be smaller than {value}"
		}
	} };
	validate(e, t, n, r) {
		return e >= t.min ? this.replySuccess(n, r) : this.replyFail(n, r, { value: t.min.toString() });
	}
	callback(e, t, n, r) {
		if (t[0] === void 0) throw Error("A minimum value must be provided");
		if (typeof e != "number" && typeof e != "string") return this.replyFail(n, r);
		let i = Number(e);
		return isNaN(i) ? this.replyFail(n, r) : this.validate(i, { min: Number(t[0]) }, n, r);
	}
}, 
// src/rules/minChars.ts
p = class extends n {
	name = "min_chars";
	strings = { fail: {
		withLabel: {
			default: "The field :label must be at least :value characters long",
			"{}": "The field {label} must be at least {value} characters long"
		},
		withoutLabel: {
			default: "This field must be at least :value characters long",
			"{}": "This field must be at least {value} characters long"
		}
	} };
	validate(e, t, n, r) {
		return e.length >= t.min ? this.replySuccess(n, r) : this.replyFail(n, r, { value: t.min.toString() });
	}
	callback(e, t, n, r) {
		if (t[0] === void 0) throw Error("A minimum value must be provided");
		if (typeof e == "boolean") return this.replyFail(n, r);
		let i = "";
		return typeof e == "number" ? i = e.toString() : typeof e == "string" && (i = e), this.validate(i, { min: parseInt(t[0]) }, n, r);
	}
}, 
// src/rules/notEqual.ts
m = class extends n {
	name = "not_equal";
	strings = { fail: {
		withLabel: {
			default: "The field :label cannot be equal to :value",
			"{}": "The field {label} cannot be equal to {value}"
		},
		withoutLabel: {
			default: "This field cannot be equal to :value",
			"{}": "This field cannot be equal to {value}"
		}
	} };
	validate(e, t, n, r) {
		for (let i of t.comparison) if (i === e) return this.replyFail(n, r, { value: e });
		return this.replySuccess(n, r);
	}
	callback(e, t, n, r) {
		if (t[0] === void 0) throw Error("A comparison value must be provided");
		let i = typeof e == "string" ? e : String(e);
		return this.validate(i, { comparison: t }, n, r);
	}
}, 
// src/rules/notRegex.ts
h = class extends n {
	name = "not_regex";
	strings = { fail: {
		withLabel: {
			default: "The field :label does not match",
			"{}": "The field {label} does not match"
		},
		withoutLabel: { default: "This field does not match" }
	} };
	validate(e, t, n, r) {
		return new RegExp(t.pattern, t.flags).test(e) ? this.replyFail(n, r) : this.replySuccess(n, r);
	}
	callback(e, t, n, r) {
		if (t[0] === void 0) throw Error("A regex must be provided");
		let i = "";
		return typeof e == "number" ? i = e.toString() : typeof e == "string" && (i = e), this.validate(i, {
			pattern: t[0],
			flags: t[1]
		}, n, r);
	}
}, 
// src/rules/numeric.ts
g = class extends n {
	name = "numeric";
	strings = { fail: {
		withLabel: {
			default: "The field :label must be a number",
			"{}": "The field {label} must be a number"
		},
		withoutLabel: { default: "This field must be a number" }
	} };
	validate(e, t, n) {
		return typeof e == "number" || /^[0-9.]+$/.test(String(e)) && !isNaN(Number(e)) ? this.replySuccess(t, n) : this.replyFail(t, n);
	}
}, 
// src/rules/regex.ts
_ = class extends n {
	name = "regex";
	strings = { fail: {
		withLabel: {
			default: "The field :label does not match",
			"{}": "The field {label} does not match"
		},
		withoutLabel: { default: "This field does not match" }
	} };
	validate(e, t, n, r) {
		return new RegExp(t.pattern, t.flags).test(e) ? this.replySuccess(n, r) : this.replyFail(n, r);
	}
	callback(e, t, n, r) {
		if (t[0] === void 0) throw Error("A regex must be provided");
		let i = "";
		return typeof e == "number" ? i = e.toString() : typeof e == "string" && (i = e), this.validate(i, {
			pattern: t[0],
			flags: t[1]
		}, n, r);
	}
}, 
// src/rules/required.ts
v = class extends n {
	name = "required";
	strings = { fail: {
		withLabel: {
			default: "The field :label is required",
			"{}": "The field {label} is required"
		},
		withoutLabel: { default: "This field is required" }
	} };
	validate(e, t, n) {
		return e == null ? this.replyFail(t, n) : typeof e == "boolean" ? this.replySuccess(t, n) : typeof e == "number" ? isNaN(e) ? this.replyFail(t, n) : this.replySuccess(t, n) : e.trim().length > 0 ? this.replySuccess(t, n) : this.replyFail(t, n);
	}
}, 
// src/validation.ts
y = class {
	rules = {
		alpha: new i(),
		alpha_dash: new a(),
		alpha_num: new o(),
		equal: new s(),
		hex_color: new c(),
		integer: new l(),
		regex: new _(),
		required: new v(),
		max: new u(),
		max_chars: new d(),
		min: new f(),
		min_chars: new p(),
		not_equal: new m(),
		not_regex: new h(),
		numeric: new g()
	};
	interpolation = ":";
	translator;
	constructor(e) {
		if (e?.customRules) for (let t of e.customRules) this.addRule(t);
		e?.interpolation && (this.interpolation = e.interpolation), e?.translator && (this.translator = e.translator);
	}
	reply = new r();
	addRule(e) {
		this.rules[e.name] = e;
	}
	hasErrors() {
		return this.reply.hasErrors;
	}
	getErrorMessages() {
		return this.reply.errorMessages;
	}
	getReplies() {
		return this.reply.replies;
	}
	validateSingle(e, t, n, r) {
		if (!this.rules[t]) throw Error("Validation rule does not exist");
		return this.rules[t].callback ? this.rules[t].callback(e, n, r, this.interpolation) : this.rules[t].validate(e, r, this.interpolation);
	}
	validate(e, t, n) {
		this.reply.clear();
		for (let r of t) {
			let t = r.split(":"), i = [];
			t[1] !== void 0 && (i = t[1].split(","));
			let a = this.validateSingle(e, t[0], i, n);
			this.translator && a.message && (a.message.trans = this.translator(a.message.key, a.message.replacements)), this.reply.push(a);
		}
		return !this.reply.hasErrors;
	}
};
export { e as Message, t as RuleReply, y as Validation, r as ValidationReply, n as ValidationRule };
