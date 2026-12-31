import test from "node:test";
import assert from "node:assert/strict";
import { analyticsAtSubmit, safeAnalyticsState } from "../src/lib/capture-diagnostics.mjs";
import { serializeConsent } from "../src/lib/cookie-consent.mjs";
import { dispatchCapturedLead } from "../src/lib/lead-capture-policy.mjs";

test("diagnostics describe client readiness without granting consent",()=>{
 const context={localStorage:{getItem:()=>null},gtag(){throw new Error("must not send")},__sgGoogleReady:true};
 assert.equal(analyticsAtSubmit(context),"no_opt_in");
 context.localStorage.getItem=()=>serializeConsent("declined");
 assert.equal(analyticsAtSubmit(context),"no_opt_in");
 context.localStorage.getItem=()=>serializeConsent("accepted");
 assert.equal(analyticsAtSubmit(context),"tag_initialized");
 context.__sgGoogleReady=false;
 assert.equal(analyticsAtSubmit(context),"tag_pending");
 assert.equal(analyticsAtSubmit({}),"unknown");
 assert.equal(safeAnalyticsState("tag_pending\nrecord_type: synthetic_test"),"unknown");
});
test("a failed conversion SDK cannot bury an accepted capture",()=>{
 const seen=new Set(), event=[];
 const send=()=>dispatchCapturedLead({success:true,captured:true,leadId:"synthetic-unit-id",isSyntheticTest:false},{source:"contact_form"},{
   claimLead(id){ if(seen.has(id))return false;seen.add(id);return true },
   conversion(){throw Error("SDK unavailable")},event(name){event.push(name)}
 });
 assert.equal(send(),true);assert.equal(send(),false);assert.deepEqual(event,["form_success"]);
});