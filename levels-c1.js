var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
CURRICULUM.push(
{
 "id": "c1-core",
 "level": "C1",
 "skill": "core",
 "nav": "أساسي: الأسلوب الرسمي",
 "title": "🎩 أساسي: الأسلوب الرسمي",
 "subtitle": "الفرق بين الفرنسي اليومي والفرنسي الرسمي والأدبي",
 "blocks": [
  { "type": "p", "text": "في C1 لازم تعرف تتنقل بين 3 مستويات من الفرنسي: اليومي (courant)، الرسمي (soutenu)، والأدبي (littéraire). كل مستوى ليه مفرداته وصيغه." },
  { "type": "h", "text": "المستويات التلاتة" },
  { "type": "table", "head": ["المستوى", "المثال", "الاستخدام"], "rows": [
   ["يومي (courant)", "C'est pas mal. / Je sais pas.", "مع الصحاب والعيلة"],
   ["رسمي (soutenu)", "Cela n'est pas négligeable. / Je ne sais pas.", "في الشغل والإيميلات الرسمية"],
   ["أدبي (littéraire)", "Il n'est point de vérité absolue.", "في الكتب والخطابات الرسمية جداً"]
  ]},
  { "type": "h", "text": "تحويلات رسمية مهمة" },
  { "type": "table", "head": ["يومي", "رسمي"], "rows": [
   ["Ça", "Cela / Ceci"],
   ["Il y a", "Il existe"],
   ["Beaucoup", "Considérablement / De nombreux"],
   ["Mais", "Cependant / Néanmoins / Toutefois"],
   ["Donc", "Par conséquent / Ainsi / C'est pourquoi"],
   ["Aussi", "Également / De même"],
   ["Très", "Extrêmement / Particulièrement"]
  ]},
  { "type": "ex", "task": "حوّل الجمل دي للرسمي: `Ça marche bien.` / `Il y a beaucoup de problèmes.`", "hint": "Ça → Cela، Il y a → Il existe، beaucoup → de nombreux.", "code": "Cela fonctionne bien. Il existe de nombreux problèmes.", "why": "الأسلوب الرسمي هو مفتاح C1." }
 ],
 "quiz": [
  { "q": "الفرق بين courant و soutenu؟", "options": [{ "text": "مفيش فرق" }, { "text": "courant يومي و soutenu رسمي" }, { "text": "courant رسمي و soutenu يومي" }, { "text": "الاتنين رسمي" }], "answer": 1, "explain": "courant = مع الصحاب، soutenu = في الشغل." },
  { "q": "`Cela` هو الرسمي من؟", "options": [{ "text": "Ça" }, { "text": "C'est" }, { "text": "Il" }, { "text": "Ce" }], "answer": 0, "explain": "Ça → Cela في الرسمي." },
  { "q": "الرسمي من donc؟", "options": [{ "text": "mais" }, { "text": "par conséquent" }, { "text": "très" }, { "text": "aussi" }], "answer": 1, "explain": "donc → par conséquent / ainsi." },
  { "q": "`Il n'est point de vérité absolue` أسلوب إيه؟", "options": [{ "text": "يومي" }, { "text": "رسمي" }, { "text": "أدبي" }, { "text": "عامي" }], "answer": 2, "explain": "point بدل pas = أدبي. ne...point بدل ne...pas." },
  { "q": "`De nombreux` معناها؟", "options": [{ "text": "قليل" }, { "text": "كتير (رسمي)" }, { "text": "بعض" }, { "text": "كل" }], "answer": 1, "explain": "de nombreux = beaucoup في الرسمي." },
  { "q": "امتى نستخدم الأسلوب الأدبي؟", "options": [{ "text": "مع الصحاب" }, { "text": "في الشغل" }, { "text": "في الكتب والخطابات الرسمية جداً" }, { "text": "في التليفون" }], "answer": 2, "explain": "littéraire = أدبي: للكتب والنصوص الرسمية جداً." }
 ],
 "exercises": [
  { "task": "حوّل 3 جمل يومية للرسمي.", "hint": "Ça → Cela، beaucoup → de nombreux، donc → par conséquent.", "code": "Cela fonctionne bien. Il existe de nombreux problèmes. Par conséquent, il faut agir.", "why": "التحويل بين المستويات مهارة C1." },
  { "task": "اكتب جملة رسمية وجملة يومية عن نفس الموضوع.", "hint": "نفس الفكرة بأسلوبين.", "code": "يومي: C'est pas mal. رسمي: Cela n'est pas négligeable.", "why": "المرونة بين المستويات هي علامة C1." }
 ]
},
{
 "id": "c1-subjonctif-passe",
 "level": "C1",
 "skill": "core",
 "nav": "subjonctif passé",
 "title": "Subjonctif passé: que j'aie fait، que je sois parti",
 "subtitle": "التعبير عن حدث منتهي داخل موقف subjective",
 "blocks": [
  { "type": "p", "text": "الـ subjonctif présent بيتكلم عن حاجة حاضرة أو مستقبلية، والـ subjonctif passé عن حاجة انتهت فعلًا لكن الجملة الرئيسية لسه بتعبّر عن موقف: أسف، تعجّب، شرط، أو تنازل. الفرق بينهم مش في الشكل بس، هو في التوقيت." },
  { "type": "h", "text": "التكوين" },
  { "type": "list", "items": [
   "avoir في subjonctif présent + participe passé: que j'aie parlé، que tu aies fini، qu'il ait vendu، que nous ayons choisi، que vous ayez pris، qu'ils aient dit",
   "être في subjonctif présent + participe passé: que je sois parti(e)، qu'il soit venu، que nous soyons restés",
   "الأفعال اللي بتاخد être هي نفس أفعال الحركة والانعكاسية، والـ participe بيتطابق مع الفاعل"
  ]},
  { "type": "h", "text": "المحفزات" },
  { "type": "table", "head": ["المحفز", "المعنى", "مثال"], "rows": [
   ["bien que / quoique", "مع إن", "Bien qu'il ait fini, il reste."],
   ["avant que", "قبل ما", "Partons avant qu'il ne pleuve."],
   ["pour que", "عشان", "Je l'ai dit pour que tout le monde ait compris."],
   ["sans que", "من غير ما", "Il est sorti sans que je l'aie vu."],
   ["je regrette que", "آسف إن", "Je regrette que tu sois parti si tôt."],
   ["je suis content que", "أنا مبسوط إن", "Je suis content que tu aies réussi."],
   ["il est possible que", "ممكن إن", "Il est possible qu'il ait oublié."]
  ]},
  { "type": "h", "text": "الفرق عن subjonctif présent" },
  { "type": "table", "head": ["الجملة", "التوقيت", "المعنى"], "rows": [
   ["Je suis content que tu viennes.", "حاضر/مستقبل", "مبسوط إنك جاي (أو هتيجي)"],
   ["Je suis content que tu sois venu.", "ماضي منتهي", "مبسوط إنك جيت"],
   ["Bien qu'il travaille, il n'avance pas.", "حاضر مستمر", "مع إنه بيشتغل، مش متقدم"],
   ["Bien qu'il ait travaillé, il n'a pas fini.", "ماضي منتهي", "مع إنه اشتغل، ما خلصش"]
  ]},
  { "type": "note", "text": "خد بالك من النفي في المحفزات: `sans que` و`avant que` ممكن ياخدوا `ne` زائدة (ne explétif) من غير ما تكون نفي: `avant qu'il ne parte` = قبل ما يمشي (مش قبل ما ما يمشيش). الـ ne دي أسلوبية وبتبان في الكتابة الرسمية." }
 ],
 "quiz": [
  { "q": "«Je suis content que tu ___ (réussir).»", "options": [{ "text": "réussisses" }, { "text": "aies réussi" }, { "text": "as réussi" }, { "text": "réussiras" }], "answer": 1, "explain": "حدث منتهي داخل موقف → subjonctif passé: aies réussi." },
  { "q": "«Bien qu'il ___ (finir), il reste travailler.»", "options": [{ "text": "finisse" }, { "text": "ait fini" }, { "text": "a fini" }, { "text": "finira" }], "answer": 1, "explain": "انتهى فعلًا → ait fini." },
  { "q": "التكوين الصح لـ `partir` (je) في subjonctif passé؟", "options": [{ "text": "que j'aie parti" }, { "text": "que je sois parti" }, { "text": "que je suis parti" }, { "text": "que je partes" }], "answer": 1, "explain": "partir بياخد être: que je sois parti(e)." },
  { "q": "«Il est sorti sans que je l'___ (voir).»", "options": [{ "text": "aie vu" }, { "text": "voie" }, { "text": "ai vu" }, { "text": "verrai" }], "answer": 0, "explain": "sans que + subjonctif، والحدث منتهٍ: aie vu." },
  { "q": "الفرق بين «Je regrette qu'il parte» و«Je regrette qu'il soit parti»؟", "options": [{ "text": "مفيش فرق" }, { "text": "الأولى عن مغادرة قادمة، والتانية عن مغادرة حصلت" }, { "text": "التانية غلط" }, { "text": "الأولى للماضي" }], "answer": 1, "explain": "présent = قادم/حاضر، passé = تم فعلاً." },
  { "q": "أنهي جملة فيها `ne` زائدة (explétif)؟", "options": [{ "text": "Je ne pense pas qu'il vienne." }, { "text": "Partons avant qu'il ne pleuve." }, { "text": "Il ne viendra pas." }, { "text": "Je ne sais pas." }], "answer": 1, "explain": "بعد avant que، الـ ne زائدة أسلوبية مش نفي." }
 ],
 "exercises": [
  { "task": "حوّل الأفعال لـ subjonctif passé.", "hint": "avoir/être في subjonctif présent + participe passé، وخد بالك من التطابق.", "code": "1) Je regrette que tu (ne pas venir). → ne sois pas venu\n2) Bien qu'elle (travailler) toute la journée, elle n'a pas fini. → ait travaillé\n3) Il est possible qu'ils (oublier) le rendez-vous. → aient oublié\n4) Je suis surpris que vous (ne pas entendre) la nouvelle. → n'ayez pas entendu\n5) Nous partirons avant qu'il (arriver). → soit arrivé", "why": "الـ subjonctif passé بيقول إن الحدث تم، مع الحفاظ على موقف الجملة الرئيسية." },
  { "task": "اختار بين subjonctif présent وsubjonctif passé حسب التوقيت.", "hint": "حصل خلاص؟ passé. لسه هيحصل أو مستمر؟ présent.", "code": "1) Je suis content que tu (être) là demain. → sois\n2) Je suis content que tu (être) là hier. → aies été\n3) Bien qu'il (pleuvoir), nous sortons. → pleuve\n4) Bien qu'il (pleuvoir) toute la nuit, les routes sont praticables. → ait plu\n5) Elle parle avant que je (pouvoir) répondre. → puisse", "why": "الاختيار بينهم هو الفرق بين موقف عن الحاضر وموقف عن الماضي." }
 ]
},
{
 "id": "c1-discours-indirect",
 "level": "C1",
 "skill": "core",
 "nav": "الكلام المنقول",
 "title": "Le discours indirect: نقل الكلام في الماضي",
 "subtitle": "il a dit que…، il m'a demandé si… — وتحويل الأزمنة والضمائر",
 "blocks": [
  { "type": "p", "text": "لما تنقل كلام حد في الماضي، تلات حاجات بتتغير في نفس الوقت: الزمن بيرجع خطوة، والضمائر بتتبدل، وظروف الزمان والمكان بتتحرك. لو غيّرت واحدة ونسيت التانية، الجملة بتبان مترجمة حرفيًا." },
  { "type": "h", "text": "رجوع الزمن" },
  { "type": "table", "head": ["الكلام الأصلي", "في النقل"], "rows": [
   ["présent: «Je travaille ici.»", "imparfait: Il a dit qu'il travaillait là."],
   ["passé composé: «J'ai fini.»", "plus-que-parfait: Il a dit qu'il avait fini."],
   ["futur: «Je viendrai.»", "conditionnel: Il a dit qu'il viendrait."],
   ["imparfait: «J'étais malade.»", "imparfait (ما بيتغيرش): Il a dit qu'il était malade."],
   ["impératif: «Viens !»", "subjonctif/infinitif: Il m'a dit de venir."]
  ]},
  { "type": "h", "text": "الضمائر وظروف الزمان والمكان" },
  { "type": "table", "head": ["الأصلي", "في النقل"], "rows": [
   ["je / mon", "il, elle / son, sa"],
   ["aujourd'hui", "ce jour-là"],
   ["demain", "le lendemain"],
   ["hier", "la veille"],
   ["maintenant", "à ce moment-là"],
   ["ici", "là"],
   ["ce / cette", "ce … -là"]
  ]},
  { "type": "h", "text": "أفعال النقل" },
  { "type": "ex", "items": [
   ["dire que", "يقول إن"],
   ["affirmer / déclarer que", "يؤكد / يعلن"],
   ["expliquer que", "يشرح إن"],
   ["ajouter que", "يضيف إن"],
   ["demander si / demander de", "يسأل إذا / يطلب أن"],
   ["répondre que", "يرد إن"],
   ["prévenir que", "يحذّر إن"],
   ["conseiller de / suggérer de", "ينصح بـ / يقترح"]
  ]},
  { "type": "h", "text": "أمثلة كاملة" },
  { "type": "ex", "items": [
   ["«Tu viens demain ?» → Il m'a demandé si je venais le lendemain.", "سألني إذا كنت جاي بكره"],
   ["«Finis ton travail !» → Elle m'a dit de finir mon travail.", "قالتلي أخلص شغلي"],
   ["«J'ai vu ce film hier.» → Il a expliqué qu'il avait vu ce film la veille.", "شرح إنه شاف الفيلم ده امبارح"],
   ["«Nous partons ce soir.» → Ils ont annoncé qu'ils partaient ce soir-là.", "أعلنوا إنهم مسافرين بالليل"]
  ]},
  { "type": "note", "text": "لو فعل النقل في المضارع، الزمن ما بيرجعش: `Il dit qu'il travaille ici` (مش travaillait). ورجوع الزمن بيحصل لما فعل النقل في الماضي (a dit, a demandé, a expliqué)." }
 ],
 "quiz": [
  { "q": "«Je viendrai» → Il a dit qu'il ___.", "options": [{ "text": "viendra" }, { "text": "viendrait" }, { "text": "vienne" }, { "text": "était venu" }], "answer": 1, "explain": "futur → conditionnel في النقل الماضي." },
  { "q": "«J'ai fini» → Elle a dit qu'elle ___.", "options": [{ "text": "a fini" }, { "text": "avait fini" }, { "text": "finirait" }, { "text": "finissait" }], "answer": 1, "explain": "passé composé → plus-que-parfait." },
  { "q": "«Tu viens demain ?» → Il m'a demandé si je venais ___.", "options": [{ "text": "demain" }, { "text": "le lendemain" }, { "text": "hier" }, { "text": "aujourd'hui" }], "answer": 1, "explain": "demain → le lendemain." },
  { "q": "«Viens !» → Il m'a dit ___.", "options": [{ "text": "de venir" }, { "text": "que je viens" }, { "text": "venir" }, { "text": "que je vienne" }], "answer": 0, "explain": "الأمر بيتحول لـ dire de + مصدر." },
  { "q": "إمتى الزمن ما بيرجعش؟", "options": [{ "text": "لما فعل النقل في الماضي" }, { "text": "لما فعل النقل في المضارع" }, { "text": "لما الجملة سؤال" }, { "text": "دايمًا بيرجع" }], "answer": 1, "explain": "Il dit que… = الزمن بيفضل زي ما هو." },
  { "q": "«J'étais malade» → Il a dit qu'il ___.", "options": [{ "text": "avait été malade" }, { "text": "était malade" }, { "text": "serait malade" }, { "text": "soit malade" }], "answer": 1, "explain": "الـ imparfait ما بيتغيرش في النقل." }
 ],
 "exercises": [
  { "task": "حوّل الكلام المباشر لكلام منقول في الماضي.", "hint": "غيّر الزمن، الضمير، وظرف الزمان في نفس الجملة.", "code": "1) «Je suis fatigué aujourd'hui.» → Il a dit qu'il était fatigué ce jour-là.\n2) «Nous partirons la semaine prochaine.» → Ils ont annoncé qu'ils partiraient la semaine suivante.\n3) «Est-ce que tu peux m'aider ?» → Elle m'a demandé si je pouvais l'aider.\n4) «Ne sors pas maintenant.» → Il m'a conseillé de ne pas sortir à ce moment-là.", "why": "التلات تحويلات لازم يحصلوا مع بعض، وإلا الجملة تبقى متناقضة." },
  { "task": "ارجع الكلام المنقول لكلام مباشر.", "hint": "رجّع الزمن خطوة لقدام، والضمائر لأصحابها.", "code": "1) Il a expliqué qu'il n'avait pas pu venir la veille.\n→ «Je n'ai pas pu venir hier.»\n2) Elle m'a demandé si j'allais bien.\n→ «Est-ce que tu vas bien ?»\n3) Ils ont dit qu'ils finiraient le travail le lendemain.\n→ «Nous finirons le travail demain.»", "why": "العكس بيثبت إن التحويل مش شكلي، وإن كل علامة زمنية ليها مقابل." }
 ]
},
{
 "id": "c1-hypotheses",
 "level": "C1",
 "skill": "core",
 "nav": "الافتراض المتقدم",
 "title": "الافتراض المتقدم: si mixte، au cas où، à condition que",
 "subtitle": "بدائل si، والشرط المختلط، والافتراض المحتمل",
 "blocks": [
  { "type": "p", "text": "في C1 بتخرج عن التركيبات التلاتة الأساسية: بتخلط الأزمنة لما الشرط في الماضي والنتيجة في الحاضر، وبتستخدم بدائل لـ si بمعاني أدق (au cas où، à condition que، pourvu que، à moins que)، وكل واحد بمزاج مختلف." },
  { "type": "h", "text": "الشرط المختلط" },
  { "type": "table", "head": ["التركيب", "المعنى", "مثال"], "rows": [
   ["si + plus-que-parfait → conditionnel présent", "شرط ماضٍ، نتيجة حاضرة", "Si j'avais étudié, je serais médecin aujourd'hui."],
   ["si + imparfait → conditionnel passé", "شرط حاضر، نتيجة ماضية", "Si j'étais plus patient, j'aurais attendu."],
   ["si + présent → impératif", "شرط واقعي مع أمر", "Si tu as le temps, appelle-moi."]
  ]},
  { "type": "h", "text": "بدائل si" },
  { "type": "table", "head": ["البديل", "المعنى", "المزاج"], "rows": [
   ["au cas où", "في حال", "+ conditionnel"],
   ["à condition que", "بشرط أن", "+ subjonctif"],
   ["pourvu que", "بشرط أن / يا ريت", "+ subjonctif"],
   ["à moins que", "إلا إذا", "+ subjonctif (وممكن ne زائدة)"],
   ["en cas de + اسم", "في حال حدوث", "+ اسم"],
   ["sinon", "وإلا", "+ جملة عادية"],
   ["sauf si", "إلا إذا", "+ indicatif"]
  ]},
  { "type": "h", "text": "أمثلة" },
  { "type": "ex", "items": [
   ["Au cas où il pleuvrait, prends un parapluie.", "في حال شتت، خد شمسية"],
   ["Je viendrai à condition que tu sois là.", "هيجي بشرط إنك تكون موجود"],
   ["Pourvu qu'il fasse beau demain !", "يا ريت الجو يبقى حلو بكره"],
   ["À moins qu'il ne change d'avis, nous partons.", "إلا إذا غيّر رأيه، إحنا مسافرين"],
   ["En cas de problème, appelle-moi.", "في حال حصلت مشكلة، اتصل بيا"],
   ["Dépêche-toi, sinon tu vas rater le train.", "استعجل، وإلا هتفوتك القطر"]
  ]},
  { "type": "note", "text": "قاعدة المزاج: `au cas où` بياخد conditionnel (مش subjonctif زي ما كتير بيفتكروا)، و`à condition que` و`pourvu que` و`à moins que` بياخدوا subjonctif. الغلط الأشهر: «au cas où il vienne» — الصح `au cas où il viendrait`." }
 ],
 "quiz": [
  { "q": "«Au cas où il ___, préviens-moi.»", "options": [{ "text": "vienne" }, { "text": "viendrait" }, { "text": "viendra" }, { "text": "venait" }], "answer": 1, "explain": "au cas où + conditionnel: viendrait." },
  { "q": "«Je viendrai à condition que tu ___ là.»", "options": [{ "text": "es" }, { "text": "sois" }, { "text": "seras" }, { "text": "serais" }], "answer": 1, "explain": "à condition que + subjonctif: sois." },
  { "q": "«Si j'avais étudié, je ___ médecin aujourd'hui.»", "options": [{ "text": "serais" }, { "text": "aurais été" }, { "text": "étais" }, { "text": "serai" }], "answer": 0, "explain": "شرط ماضٍ ونتيجة حاضرة: conditionnel présent." },
  { "q": "«___ qu'il fasse beau demain !» — أمنية", "options": [{ "text": "Pourvu" }, { "text": "Au cas où" }, { "text": "Sauf si" }, { "text": "Sinon" }], "answer": 0, "explain": "pourvu que + subjonctif = أمنية/شرط." },
  { "q": "«À moins qu'il ___ d'avis, nous partons.»", "options": [{ "text": "change" }, { "text": "ne change" }, { "text": "changera" }, { "text": "changerait" }], "answer": 1, "explain": "à moins que + subjonctif، والـ ne زائدة مقبولة: ne change." },
  { "q": "«Dépêche-toi, ___ tu vas rater le train.»", "options": [{ "text": "sinon" }, { "text": "sauf" }, { "text": "au cas où" }, { "text": "pourvu que" }], "answer": 0, "explain": "sinon = وإلا، وبعدها جملة عادية." }
 ],
 "exercises": [
  { "task": "اختار البديل المناسب لـ si حسب المعنى: au cas où / à condition que / à moins que / sinon.", "hint": "في حال؟ بشرط؟ إلا إذا؟ وإلا؟", "code": "1) ___ il pleuvrait, prends un parapluie. → Au cas où\n2) Je t'accompagne ___ tu conduises. → à condition que\n3) ___ tu te dépêches, tu vas être en retard. → À moins que (مع ne زائدة)\n4) Pars maintenant, ___ tu seras en retard. → sinon", "why": "كل بديل بيحمل درجة يقين مختلفة، والاختيار بيفرق في المعنى مش في الشكل بس." },
  { "task": "أكمل الجمل بالشرط المختلط الصحيح.", "hint": "شرط ماضٍ + نتيجة حاضرة = plus-que-parfait + conditionnel présent.", "code": "1) Si j'(accepter) ce poste, je (vivre) à Paris aujourd'hui.\n→ Si j'avais accepté ce poste, je vivrais à Paris aujourd'hui.\n2) Si tu (être) plus attentif, tu (ne pas rater) l'examen la semaine dernière.\n→ Si tu étais plus attentif, tu n'aurais pas raté l'examen la semaine dernière.\n3) Si nous (partir) plus tôt, nous (être) déjà arrivés.\n→ Si nous étions partis plus tôt, nous serions déjà arrivés.", "why": "الشرط المختلط بيدّي دقة زمنية أعلى من التركيبة الكلاسيكية، ودي مهارة C1." }
 ]
},
{
 "id": "c1-listen",
 "level": "C1",
 "skill": "listening",
 "nav": "استماع: محاضرة",
 "title": "🎧 استماع: محاضرة",
 "subtitle": "اسمع محاضرة أكاديمية عن اللسانيات",
 "blocks": [
  { "type": "p", "text": "المحاضرات الأكاديمية هي نصوص C1. اللغة رسمية والموضوع متخصص. اسمع للفكرة العامة الأول، وبعدين للحجج." },
  { "type": "p", "text": "La linguistique moderne s'interroge sur la nature du langage humain. Certains linguistes, comme Noam Chomsky, affirment que la capacité linguistique est innée, c'est-à-dire que nous naissons avec une grammaire universelle. D'autres, comme les behavioristes, soutiennent que le langage est entièrement acquis par l'expérience et l'imitation. La vérité se situe probablement entre les deux : nous avons une prédisposition biologique pour le langage, mais l'environnement joue un rôle crucial dans son développement.", "ar": "اللسانيات الحديثة بتتساءل عن طبيعة اللغة البشرية. بعض اللسانيين، زي نوام تشومسكي، بيقولوا إن القدرة اللغوية فطرية، يعني بنتولد بجرامر عالمي. آخرين، زي السلوكيين، بيؤكدوا إن اللغة مكتسبة بالكامل من التجربة والتقليد. الحقيقة على الأرجح في النص: عندنا استعداد بيولوجي للغة، بس البيئة بتلعب دور حاسم في تطويرها." },
  { "type": "h", "text": "مفردات أكاديمية" },
  { "type": "table", "head": ["الفرنسي", "المعنى"], "rows": [
   ["s'interroger sur", "يتساءل عن"],
   ["inné", "فطري"],
   ["c'est-à-dire", "يعني / أي"],
   ["acquis", "مكتسب"],
   ["se situer", "تقع / تكون"],
   ["la prédisposition", "الاستعداد"],
   ["crucial", "حاسم / مهم جداً"]
  ]}
 ],
 "quiz": [
  { "q": "المحاضرة عن إيه؟", "options": [{ "text": "تاريخ فرنسا" }, { "text": "طبيعة اللغة البشرية" }, { "text": "الأكل الفرنسي" }, { "text": "السفر" }], "answer": 1, "explain": "la nature du langage humain." },
  { "q": "تشومسكي بيقول إيه؟", "options": [{ "text": "اللغة مكتسبة" }, { "text": "اللغة فطرية" }, { "text": "اللغة صعبة" }, { "text": "اللغة سهلة" }], "answer": 1, "explain": "la capacité linguistique est innée." },
  { "q": "السلوكيين بيقولوا إيه؟", "options": [{ "text": "اللغة فطرية" }, { "text": "اللغة مكتسبة من التجربة" }, { "text": "اللغة صعبة" }, { "text": "اللغة سهلة" }], "answer": 1, "explain": "le langage est entièrement acquis par l'expérience." },
  { "q": "رأي المحاضر؟", "options": [{ "text": "تشومسكي صح" }, { "text": "السلوكيين صح" }, { "text": "الحقيقة في النص" }, { "text": "مفيش رأي" }], "answer": 2, "explain": "La vérité se situe probablement entre les deux." },
  { "q": "`inné` معناها؟", "options": [{ "text": "مكتسب" }, { "text": "فطري" }, { "text": "صعب" }, { "text": "سهل" }], "answer": 1, "explain": "inné = فطري / موجود من الولادة." },
  { "q": "`c'est-à-dire` معناها؟", "options": [{ "text": "يعني / أي" }, { "text": "لكن" }, { "text": "عشان كده" }, { "text": "في الختام" }], "answer": 0, "explain": "c'est-à-dire = يعني / أي (توضيح)." }
 ],
 "exercises": [
  { "task": "اكتب بالفرنسي: موقف المحاضر من النقاش (بينحاز لأي جهة؟) وحاجة واحدة فهمتها ضمنياً من أسلوبه مش من تصريحه.", "hint": "المحاضر مش بيحسم رأيه مباشرة؛ دور على علامات التحفظ (il semblerait, sans doute).", "code": "Le conférencier ne tranche pas directement : il semblerait qu'il privilégie une position intermédiaire. Sans le dire explicitement, il laisse entendre que le débat reste ouvert.", "why": "فهم الضمني والمواقف غير المحسومة هو جوهر الاستماع في C1." },
  { "task": "اكتب رأيك في النقاش في 3 جمل.", "hint": "À mon sens... Il est indéniable que...", "code": "À mon sens, la vérité est entre les deux. Il est indéniable que nous avons une prédisposition, mais l'environnement est crucial.", "why": "التعبير عن الرأي في موضوع أكاديمي مهارة C1." }
 ]
},
{
 "id": "c1-read",
 "level": "C1",
 "skill": "reading",
 "nav": "قراءة: نص أكاديمي",
 "title": "📖 قراءة: نص أكاديمي",
 "subtitle": "اقرا نص أكاديمي عن الفلسفة واللغة",
 "blocks": [
  { "type": "p", "text": "النصوص الأكاديمية في C1 بتتطلب فهم عميق ومفردات متخصصة. النص ده عن العلاقة بين اللغة والفكر." },
  { "type": "p", "text": "La question du rapport entre langue et pensée est l'une des plus anciennes de la philosophie. Wilhelm von Humboldt affirmait que chaque langue porte en elle une vision du monde particulière. Cette idée, reprise par Sapir et Whorf, est connue sous le nom d'hypothèse de la relativité linguistique. Selon cette hypothèse, la structure de notre langue influencerait notre façon de penser. Cependant, cette théorie reste controversée : certains psychologues cognitifs soutiennent que la pensée précède le langage et que les concepts universels existent indépendamment des langues. Le débat reste ouvert.", "ar": "سؤال العلاقة بين اللغة والفكر من أقدم الأسئلة الفلسفية. فيلهلم فون همبولت كان بيقول إن كل لغة بتحمل فيها رؤية خاصة للعالم. الفكرة دي، اللي تبناها سابير وورف، معروفة باسم فرضية النسبية اللغوية. حسب الفرضية دي، تركيب لغتنا بيأثر على طريقة تفكيرنا. بس النظرية دي لسه مثيرة للجدل: بعض علماء النفس المعرفي بيؤكدوا إن الفكر بيسبق اللغة وإن فيه مفاهيم عالمية موجودة بغض النظر عن اللغات. النقاش لسه مفتوح." },
  { "type": "h", "text": "مفردات أكاديمية" },
  { "type": "table", "head": ["الفرنسي", "المعنى"], "rows": [
   ["le rapport", "العلاقة"],
   ["la vision du monde", "رؤية العالم"],
   ["la relativité linguistique", "النسبية اللغوية"],
   ["influencer", "يأثر على"],
   ["controversé", "مثير للجدل"],
   ["précéder", "يسبق"],
   ["indépendamment de", "بغض النظر عن"],
   ["le débat reste ouvert", "النقاش لسه مفتوح"]
  ]}
 ],
 "quiz": [
  { "q": "النص عن إيه؟", "options": [{ "text": "تاريخ فرنسا" }, { "text": "العلاقة بين اللغة والفكر" }, { "text": "الأكل الفرنسي" }, { "text": "السفر" }], "answer": 1, "explain": "le rapport entre langue et pensée." },
  { "q": "فرضية النسبية اللغوية بتقول إيه؟", "options": [{ "text": "اللغة مش بتأثر على الفكر" }, { "text": "اللغة بتأثر على الفكر" }, { "text": "الفكر بيسبق اللغة" }, { "text": "مفيش علاقة" }], "answer": 1, "explain": "la structure de notre langue influencerait notre façon de penser." },
  { "q": "علماء النفس المعرفي بيقولوا إيه؟", "options": [{ "text": "اللغة بتأثر على الفكر" }, { "text": "الفكر بيسبق اللغة" }, { "text": "مفيش مفاهيم عالمية" }, { "text": "اللغة فطرية" }], "answer": 1, "explain": "la pensée précède le langage." },
  { "q": "`controversé` معناها؟", "options": [{ "text": "متفق عليه" }, { "text": "مثير للجدل" }, { "text": "واضح" }, { "text": "بسيط" }], "answer": 1, "explain": "controversé = مثير للجدل / محل نقاش." },
  { "q": "النقاش؟", "options": [{ "text": "انتهى" }, { "text": "لسه مفتوح" }, { "text": "مفيش نقاش" }, { "text": "اتحل" }], "answer": 1, "explain": "Le débat reste ouvert = النقاش لسه مفتوح." },
  { "q": "`indépendamment de` معناها؟", "options": [{ "text": "بسبب" }, { "text": "بغض النظر عن" }, { "text": "عشان" }, { "text": "بفضل" }], "answer": 1, "explain": "indépendamment de = بغض النظر عن / بمعزل عن." }
 ],
 "exercises": [
  { "task": "اكتب بالفرنسي: فرضية النص في جملة، وحجة داعمة واحدة، ونقطة ضمنية فهمتها من أسلوب الكاتب مش من تصريحه.", "hint": "لاحظ درجات التحفظ (dans une certaine mesure, il semble que).", "code": "L'hypothèse : la langue influencerait notre pensée. Un argument : les distinctions lexicales varient selon les langues. Un implicite : l'auteur reste prudent et ne considère pas la thèse comme prouvée.", "why": "القراءة في C1 بتطلب التقاط الضمني ودرجات التحفظ، مش بس الفكرة العامة." },
  { "task": "اكتب رأيك في الفرضية في 3 جمل.", "hint": "À mon sens... Il est indéniable que... Cependant...", "code": "À mon sens, la langue influence notre pensée. Il est indéniable que les mots façonnent notre vision du monde. Cependant, la pensée existe aussi sans langue.", "why": "التعبير عن الرأي في موضوع أكاديمي مهارة C1." }
 ]
},
{
 "id": "c1-write",
 "level": "C1",
 "skill": "writing",
 "nav": "كتابة: مقال أكاديمي",
 "title": "✍️ كتابة: مقال أكاديمي",
 "subtitle": "اكتب مقال أكاديمي منظم بأسلوب رسمي",
 "blocks": [
  { "type": "p", "text": "المقال الأكاديمي في C1 بيتطلب أسلوب رسمي وحجج منطقية ومصادر. الهيكل: مقدمة، عرض النظريات، تحليل نقدي، ختام." },
  { "type": "h", "text": "تعبيرات أكاديمية" },
  { "type": "table", "head": ["الفرنسي", "المعنى"], "rows": [
   ["Il convient d'examiner", "من المناسب ندرس"],
   ["Il est à noter que", "من المهم ملاحظة إن"],
   ["Selon certains auteurs", "حسب بعض الكتاب"],
   ["Cette théorie postule que", "النظرية دي بتفترض إن"],
   ["Néanmoins, il reste à démontrer", "ومع ذلك، لسه محتاج إثبات"],
   ["En définitive", "في النهاية / في المحصلة"]
  ]},
  { "type": "ex", "task": "اكتب مقدمة مقال أكاديمي عن موضوع تختاره.", "hint": "Il convient d'examiner... Selon certains auteurs...", "code": "Il convient d'examiner la question de l'intelligence artificielle. Selon certains auteurs, elle transformera la société. Néanmoins, il reste à démontrer ses limites.", "why": "المقدمة الأكاديمية هي مفتاح المقال." }
 ],
 "quiz": [
  { "q": "`Il convient d'examiner` معناها؟", "options": [{ "text": "من السهل دراسة" }, { "text": "من المناسب ندرس" }, { "text": "من الصعب دراسة" }, { "text": "مش مهم دراسة" }], "answer": 1, "explain": "Il convient de = من المناسب / من الواجب." },
  { "q": "`Selon certains auteurs` معناها؟", "options": [{ "text": "كل الكتاب بيقولوا" }, { "text": "حسب بعض الكتاب" }, { "text": "مفيش كتاب" }, { "text": "أنا بقول" }], "answer": 1, "explain": "selon = حسب: حسب بعض الكتاب." },
  { "q": "`En définitive` معناها؟", "options": [{ "text": "في البداية" }, { "text": "في النهاية / في المحصلة" }, { "text": "في النص" }, { "text": "في الختام" }], "answer": 1, "explain": "en définitive = في النهاية / في المحصلة (رسمي)." },
  { "q": "`Néanmoins` معناها؟", "options": [{ "text": "عشان كده" }, { "text": "ومع ذلك" }, { "text": "كمان" }, { "text": "في الختام" }], "answer": 1, "explain": "néanmoins = ومع ذلك / لكن (رسمي)." },
  { "q": "`Cette théorie postule que` معناها؟", "options": [{ "text": "النظرية بتثبت إن" }, { "text": "النظرية بتفترض إن" }, { "text": "النظرية بتنفي إن" }, { "text": "النظرية بتقول إن" }], "answer": 1, "explain": "postuler = يفترض (فرضية)." },
  { "q": "`Il est à noter que` معناها؟", "options": [{ "text": "من السهل ملاحظة إن" }, { "text": "من المهم ملاحظة إن" }, { "text": "من الصعب ملاحظة إن" }, { "text": "مش مهم ملاحظة إن" }], "answer": 1, "explain": "Il est à noter que = من المهم ملاحظة إن." }
 ],
 "exercises": [
  { "task": "اكتب مقال أكاديمي قصير (10 جمل) عن موضوع تختاره.", "hint": "مقدمة، نظريات، تحليل، ختام.", "code": "Il convient d'examiner la question. Selon certains auteurs... Néanmoins... En définitive...", "why": "المقال الأكاديمي هو مهارة C1 الأساسية." },
  { "task": "صحح الغلط: `Je pense que c'est vrai.` (عايز أسلوب أكاديمي)", "hint": "الأسلوب الأكاديمي بيتجنب je.", "code": "Il convient de noter que cette affirmation est exacte. / Il est indéniable que cette thèse est valable.", "why": "الأسلوب الأكاديمي بيتجنب الضمير الشخصي." }
 ]
},
{
 "id": "c1-speak",
 "level": "C1",
 "skill": "speaking",
 "nav": "كلام: عرض تقديمي",
 "title": "🗣️ كلام: عرض تقديمي",
 "subtitle": "قدم عرض أكاديمي أو مهني بالفرنسي",
 "blocks": [
  { "type": "p", "text": "العرض التقديمي في C1 بيتطلب تنظيم واضح وأسلوب رسمي وثقة. الهيكل: مقدمة، نقاط رئيسية، أمثلة، ختام." },
  { "type": "h", "text": "تعبيرات العرض" },
  { "type": "list", "items": [
   "`Je vais vous parler de...` = هتكلم معاكم عن...",
   "`Tout d'abord... Ensuite... Enfin...` = الأول... بعدين... في الآخر...",
   "`Permettez-moi de citer un exemple.` = اسمحولي أذكر مثال.",
   "`Comme vous pouvez le constater...` = زي ما حضرتكم شايفين...",
   "`Pour conclure, je dirais que...` = عشان أخلص، هقول إن...",
   "`Je vous remercie de votre attention.` = متشكر على انتباهكم."
  ]},
  { "type": "speak", "en": "Je vais vous parler de l'importance des langues étrangères. Tout d'abord, elles ouvrent des portes professionnelles. Ensuite, elles enrichissent la culture personnelle. Enfin, elles permettent de comprendre le monde. Pour conclure, apprendre une langue est un investissement.", "ar": "هتكلم معاكم عن أهمية اللغات الأجنبية. الأول، بتفتح أبواب مهنية. بعدين، بتغني الثقافة الشخصية. في الآخر، بتخلينا نفهم العالم. عشان أخلص، تعلم لغة هو استثمار." }
 ],
 "quiz": [
  { "q": "أول جملة في العرض؟", "options": [{ "text": "الختام" }, { "text": "المقدمة" }, { "text": "الأمثلة" }, { "text": "الشكر" }], "answer": 1, "explain": "ابدأ بالمقدمة: Je vais vous parler de..." },
  { "q": "`Permettez-moi de citer un exemple` معناها؟", "options": [{ "text": "اسمحولي أذكر مثال" }, { "text": "اسمحولي أخلص" }, { "text": "اسمحولي أسأل" }, { "text": "اسمحولي أشكر" }], "answer": 0, "explain": "citer = يذكر: اسمحولي أذكر مثال." },
  { "q": "`Je vous remercie de votre attention` معناها؟", "options": [{ "text": "متشكر على وقتكم" }, { "text": "متشكر على انتباهكم" }, { "text": "متشكر على حضوركم" }, { "text": "متشكر على أسئلتكم" }], "answer": 1, "explain": "de votre attention = على انتباهكم." },
  { "q": "ترتيب العرض الصح؟", "options": [{ "text": "ختام، أمثلة، مقدمة" }, { "text": "مقدمة، نقاط، أمثلة، ختام" }, { "text": "أمثلة، مقدمة، ختام" }, { "text": "مقدمة، ختام" }], "answer": 1, "explain": "مقدمة، نقاط رئيسية، أمثلة، ختام." },
  { "q": "`Pour conclure` معناها؟", "options": [{ "text": "عشان أبدأ" }, { "text": "عشان أخلص" }, { "text": "عشان أوضح" }, { "text": "عشان أشكر" }], "answer": 1, "explain": "Pour conclure = عشان أخلص." },
  { "q": "`Comme vous pouvez le constater` معناها؟", "options": [{ "text": "زي ما حضرتكم شايفين" }, { "text": "زي ما أنا شايف" }, { "text": "مش واضح" }, { "text": "مش مهم" }], "answer": 0, "explain": "constater = يلاحظ: زي ما حضرتكم شايفين." }
 ],
 "exercises": [
  { "task": "سجل صوتك وانت بتقدم عرض قصير (دقيقة) عن موضوع تختاره.", "hint": "مقدمة، نقاط، ختام.", "code": "سجل، اسمع، صحح.", "why": "العرض التقديمي هو أعلى مهارة كلام." },
  { "task": "اكتب هيكل عرض عن موضوع تختاره (5 نقاط).", "hint": "مقدمة، 3 نقاط، ختام.", "code": "1. Je vais vous parler de... 2. Tout d'abord... 3. Ensuite... 4. Enfin... 5. Pour conclure...", "why": "الهيكل الواضح هو أساس العرض الجيد." }
 ]
}
);
