window.GAON_PRIVACY_PAGE_URL="https://nitzotz-app.github.io/";/* BUILD INPUT: exact deployed privacy page URL (https). Empty = no link rendered; native external-open stays inert. */
/* No release activation without a native build flag and independently verified backend. */
window.GAON_PARENT_ADAPTER78=GaonParentAdapter52_78.make({endpoint:'https://nycdnzaxwzcrpuvnozxy.supabase.co',publicKey:'sb_publishable_xkcGD4n77GqsFgb3GzbBlQ_7gqNatgF',parentAccounts78:true,transport:GaonNativeTransport36.fetch});

window.GAON_SESSION125_ENABLED=typeof GaonParentSession125!=="undefined"&&window.prompt("gaon-parent-session125",'{"op":"available"}')==="parent-session125-ready";if(window.GAON_SESSION125_ENABLED)window.GAON_PARENT_ADAPTER78=GaonParentSession125.wrap(window.GAON_PARENT_ADAPTER78);

window.GAON_OWNER_RECOVERY_CURRENT=window.GAON_SESSION125_ENABLED===true&&window.prompt('gaon-parent-account78','owner-recovery-current')==='owner-recovery-ready';

window.GAON_REGULAR_PARENT_ENABLED=window.GAON_SESSION125_ENABLED===true&&window.prompt('gaon-parent-account78','regular-accounts')==='regular-parent-ready';

window.GAON_PARENT_MAIL_CURRENT=window.GAON_SESSION125_ENABLED===true&&window.prompt('gaon-parent-account78','account-mail-current')==='parent-mail-ready';

window.GAON_FAMILY128_ENABLED=window.GAON_SESSION125_ENABLED===true&&window.prompt('gaon-parent-account78','family128')==='family128-ready';
if(window.GAON_FAMILY128_ENABLED){window.GAON_PARENT_ADAPTER78=GaonFamilyBinding126.attach(window.GAON_PARENT_ADAPTER78,GaonParentFamily126.make({enabled:true,endpoint:'https://nycdnzaxwzcrpuvnozxy.supabase.co',publicKey:'sb_publishable_xkcGD4n77GqsFgb3GzbBlQ_7gqNatgF',transport:GaonNativeTransport36.fetch}));}

if(window.GAON_FAMILY128_ENABLED&&GaonLocalChild130.enabled())window.GAON_PARENT_ADAPTER78={...window.GAON_PARENT_ADAPTER78,localChild130:async(token,x)=>GaonLocalChild130.open(x.child)};

// Missing native cloud flag OR final disclosure keeps the cloud family path unavailable.
window.GAON_CLOUD146_ENABLED=window.GAON_FAMILY128_ENABLED&&GaonCloudChild142.enabled();
if(window.GAON_CLOUD146_ENABLED){const config={enabled:true,endpoint:'https://nycdnzaxwzcrpuvnozxy.supabase.co',publicKey:'sb_publishable_xkcGD4n77GqsFgb3GzbBlQ_7gqNatgF',transport:GaonNativeTransport36.fetch};window.GAON_PARENT_ADAPTER78=GaonFamilyConsentBinding170.attach(window.GAON_PARENT_ADAPTER78,GaonFamilyConsent170.make(config));window.GAON_PARENT_ADAPTER78=GaonConsentBinding138.attach(window.GAON_PARENT_ADAPTER78,GaonParentConsent138.make(config));window.GAON_PARENT_ADAPTER78=GaonConsentResolve145.attach(window.GAON_PARENT_ADAPTER78,GaonConsentResolve145.make(config));window.GAON_PARENT_ADAPTER78=GaonCloudChild142.attach(window.GAON_PARENT_ADAPTER78);}

// Weekly email report opt-in: cloud path plus a final disclosure notice. Without the
// final notice the toggle stays unavailable, so wiring can ship before activation.
window.GAON_WEEKLY22_ENABLED=window.GAON_CLOUD146_ENABLED===true&&typeof window.GAON_FINAL_WEEKLY_NOTICE22==='string'&&!!window.GAON_FINAL_WEEKLY_NOTICE22.trim()&&typeof window.GAON_FINAL_WEEKLY_NOTICE22_VERSION==='string'&&/^[a-z0-9][a-z0-9._-]{2,63}$/.test(window.GAON_FINAL_WEEKLY_NOTICE22_VERSION);
if(window.GAON_WEEKLY22_ENABLED)window.GAON_PARENT_ADAPTER78=GaonWeeklyBinding22.attach(window.GAON_PARENT_ADAPTER78,GaonParentWeekly22.make({enabled:true,endpoint:'https://nycdnzaxwzcrpuvnozxy.supabase.co',publicKey:'sb_publishable_xkcGD4n77GqsFgb3GzbBlQ_7gqNatgF',transport:GaonNativeTransport36.fetch,noticeVersion:window.GAON_FINAL_WEEKLY_NOTICE22_VERSION}));
