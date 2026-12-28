var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
CURRICULUM.push(
{
 "id": "c2-core",
 "level": "C2",
 "skill": "core",
 "nav": "أساسي: البلاغة والتعابير",
 "title": "🎭 أساسي: البلاغة والتعابير",
 "subtitle": "التعابير الاصطلاحية والأساليب البلاغية في الفرنسي",
 "blocks": [
  { "type": "p", "text": "في C2 بتتقن الفرنسي زي الفرنسيين بالظبط. ده معناه فهم التعابير الاصطلاحية (expressions idiomatiques) والأساليب البلاغية (figures de style) واللعب بالكلام." },
  { "type": "h", "text": "تعابير اصطلاحية شهيرة" },
  { "type": "table", "head": ["التعبير", "المعنى الحرفي", "المعنى الحقيقي"], "rows": [
   ["Avoir le cœur sur la main", "القلب على اليد", "كريم جداً"],
   ["Mettre son grain de sel", "يحط ملحه", "يتدخل في اللي مش شغله"],
   ["Tomber dans les pommes", "يقع في التفاح", "يغمى عليه"],
   ["Avoir un coup de foudre", "ضربة برق", "حب من أول نظرة"],
   ["Être dans la lune", "يكون في القمر", "يكون سارح"],
   ["Poser un lapin", "يحط أرنب", "يطلع حد (مايجاش للموعد)"]
  ]},
  { "type": "h", "text": "الأساليب البلاغية" },
  { "type": "table", "head": ["الأسلوب", "التعريف", "مثال"], "rows": [
   ["La métaphore", "استعارة", "Il est un lion. = هو أسد (شجاع)"],
   ["La comparaison", "تشبيه", "Il est fort comme un lion. = قوي زي الأسد"],
   ["L'hyperbole", "مبالغة", "Je meurs de faim. = بموت من الجوع"],
   ["L'euphémisme", "تلطيف", "Il nous a quittés. = راح عنا (مات)"],
   ["La litote", "تقليل", "Ce n'est pas mal. = مش وحش (يعني كويس)"]
  ]},
  { "type": "ex", "task": "استخدم 3 تعابير اصطلاحية في جمل من حياتك.", "hint": "coup de foudre, tomber dans les pommes, être dans la lune.", "code": "J'ai eu un coup de foudre pour Paris. Mon ami est tombé dans les pommes. Il est toujours dans la lune.", "why": "التعابير الاصطلاحية هي علامة C2." }
 ],
 "quiz": [
  { "q": "`Avoir un coup de foudre` معناها؟", "options": [{ "text": "ضربة برق" }, { "text": "حب من أول نظرة" }, { "text": "يغمى عليه" }, { "text": "يكون سارح" }], "answer": 1, "explain": "coup de foudre = حب من أول نظرة (مجازي)." },
  { "q": "`Tomber dans les pommes` معناها؟", "options": [{ "text": "يقع في التفاح" }, { "text": "يغمى عليه" }, { "text": "ياكل تفاح" }, { "text": "يشتري تفاح" }], "answer": 1, "explain": "tomber dans les pommes = يغمى عليه." },
  { "q": "`Être dans la lune` معناها؟", "options": [{ "text": "يكون في القمر" }, { "text": "يكون سارح" }, { "text": "يكون نايم" }, { "text": "يكون صاحي" }], "answer": 1, "explain": "être dans la lune = يكون سارح / مش مركز." },
  { "q": "`Je meurs de faim` أسلوب إيه؟", "options": [{ "text": "استعارة" }, { "text": "تشبيه" }, { "text": "مبالغة" }, { "text": "تلطيف" }], "answer": 2, "explain": "hyperbole = مبالغة: بموت من الجوع." },
  { "q": "`Il nous a quittés` أسلوب إيه؟", "options": [{ "text": "مبالغة" }, { "text": "تلطيف" }, { "text": "استعارة" }, { "text": "تشبيه" }], "answer": 1, "explain": "euphémisme = تلطيف: راح عنا (مات)." },
  { "q": "`Poser un lapin` معناها؟", "options": [{ "text": "يحط أرنب" }, { "text": "يطلع حد (مايجاش للموعد)" }, { "text": "يشتري أرنب" }, { "text": "يربي أرنب" }], "answer": 1, "explain": "poser un lapin = يطلع حد / مايجاش للموعد." }
 ],
 "exercises": [
  { "task": "اكتب 3 جمل بتعابير اصطلاحية عن حياتك.", "hint": "coup de foudre, dans la lune, tomber dans les pommes.", "code": "J'ai eu un coup de foudre pour le français. Mon ami est toujours dans la lune. Hier, j'ai failli tomber dans les pommes.", "why": "التعابير الاصطلاحية هي علامة C2." },
  { "task": "حدد الأسلوب البلاغي في: `Il est fort comme un lion.`", "hint": "comme = زي.", "code": "Comparaison (تشبيه): قوي زي الأسد.", "why": "الفرق بين métaphore و comparaison مهم." }
 ]
},
{
 "id": "c2-nominalisation",
 "level": "C2",
 "skill": "core",
 "nav": "الأسلوب الاسمي",
 "title": "La nominalisation: من الفعل للاسم في الكتابة الرسمية",
 "subtitle": "procéder à، la mise en œuvre، faire l'objet de — وإمتى تقتل النص",
 "blocks": [
  { "type": "p", "text": "الفرنساوي الرسمي بيحب يحوّل الأفعال لأسماء: «on a appliqué la loi» بتبقى «l'application de la loi». ده اسمه nominalisation، وهو أساس الأسلوب الإداري والأكاديمي، ولو زاد بيحوّل النص لكلام مبهم بلا فاعل." },
  { "type": "h", "text": "التحويل: فعل → اسم" },
  { "type": "table", "head": ["الفعل", "الاسم", "مثال رسمي"], "rows": [
   ["appliquer", "l'application", "L'application de la loi est obligatoire."],
   ["augmenter", "l'augmentation / la hausse", "On constate une augmentation des prix."],
   ["analyser", "l'analyse", "L'analyse des données a pris deux semaines."],
   ["mettre en œuvre", "la mise en œuvre", "La mise en œuvre du projet est prévue en mai."],
   ["décider", "la décision", "La décision a été prise à l'unanimité."],
   ["améliorer", "l'amélioration", "Une amélioration sensible a été observée."]
  ]},
  { "type": "h", "text": "أفعال الحشو الرسمية" },
  { "type": "ex", "items": [
   ["procéder à + اسم", "يقوم بـ — Nous procéderons à une vérification."],
   ["effectuer / réaliser", "ينفّذ — Une enquête a été effectuée."],
   ["faire l'objet de", "يكون موضوعًا لـ — Le dossier fait l'objet d'un examen."],
   ["faire état de", "يذكر — Le rapport fait état de difficultés."],
   ["tenir compte de", "يأخذ في الحسبان — Il faut tenir compte des contraintes."],
   ["mettre en place", "يستحدث — Un dispositif a été mis en place."]
  ]},
  { "type": "h", "text": "نفس الجملة بأسلوبين" },
  { "type": "table", "head": ["أسلوب اسمي (رسمي)", "أسلوب فعلي (واضح)"], "rows": [
   ["L'application de la réforme a été décidée par le ministère.", "Le ministère a décidé d'appliquer la réforme."],
   ["Une vérification des comptes sera effectuée.", "Nous vérifierons les comptes."],
   ["La mise en œuvre du plan nécessite des moyens.", "Pour appliquer le plan, il faut des moyens."],
   ["Le rapport fait état d'une baisse des ventes.", "Le rapport indique que les ventes baissent."]
  ]},
  { "type": "note", "text": "علامة الخطر: جملة فيها أكتر من اسمين مشتقين من أفعال وفعل واحد بس. والحل إنك ترجع الفعل وتحدد الفاعل. وفي التقارير اللي بتطلب مسؤولية، `des erreurs ont été commises` بتخفي مين غلط، بينما `l'équipe a commis des erreurs` بتقول." }
 ],
 "quiz": [
  { "q": "«On a appliqué la loi» بالأسلوب الاسمي؟", "options": [{ "text": "L'application de la loi a été réalisée." }, { "text": "La loi applique." }, { "text": "On applique la loi." }, { "text": "Loi appliquée on." }], "answer": 0, "explain": "الفعل appliquer بقى الاسم l'application، مع فعل مساعد." },
  { "q": "«procéder à» معناها؟", "options": [{ "text": "يُصدر" }, { "text": "يقوم بـ / يشرع في" }, { "text": "يرفض" }, { "text": "يؤجل" }], "answer": 1, "explain": "procéder à = يقوم بإجراء ما (رسمي)." },
  { "q": "«Le dossier fait l'objet d'un examen» معناها؟", "options": [{ "text": "الملف رُفض" }, { "text": "الملف تحت الدراسة" }, { "text": "الملف اتقفل" }, { "text": "الملف ضاع" }], "answer": 1, "explain": "faire l'objet de = يكون موضوعًا لـ، يعني بيتفحص." },
  { "q": "إمتى الأسلوب الاسمي مشكلة؟", "options": [{ "text": "في التقرير الرسمي" }, { "text": "لما يخفي الفاعل ويصعّب المعنى" }, { "text": "في العقد" }, { "text": "لما يكون قصير" }], "answer": 1, "explain": "الاسمية الزايدة بتشيل المسؤولية وتبهّم النص." },
  { "q": "أنهي جملة أسلوبها فعلي واضح؟", "options": [{ "text": "Une vérification des comptes sera effectuée." }, { "text": "Nous vérifierons les comptes." }, { "text": "Il sera procédé à une vérification." }, { "text": "La vérification fait l'objet d'une procédure." }], "answer": 1, "explain": "فعل مباشر وفاعل واضح: nous vérifierons." },
  { "q": "«mettre en œuvre» معناها؟", "options": [{ "text": "ينفّذ / يطبّق" }, { "text": "يؤجل" }, { "text": "يلغي" }, { "text": "يشتري" }], "answer": 0, "explain": "mettre en œuvre = ينفّذ، والاسم la mise en œuvre." }
 ],
 "exercises": [
  { "task": "حوّل الجمل الرسمية دي لأسلوب فعلي واضح.", "hint": "شيل الاسم المشتق، رجّع الفعل، وحدد الفاعل لو معروف.", "code": "1) Une vérification des comptes sera effectuée. → Nous vérifierons les comptes.\n2) La décision a été prise par le comité. → Le comité a pris la décision.\n3) La mise en œuvre du projet est prévue. → Nous prévoyons de mettre en œuvre le projet.\n4) Le rapport fait état d'une baisse des ventes. → Le rapport indique que les ventes baissent.", "why": "التحويل بيرجّع الوضوح والمسؤولية من غير ما يخرّب السجل الرسمي." },
  { "task": "حوّل الفقرتين دول لأسلوب رسمي مناسب لتقرير.", "hint": "استخدم nominalisation، procéder à، faire l'objet de، mettre en place.", "code": "1) Nous avons vérifié les dossiers et nous avons trouvé des erreurs.\n→ Une vérification des dossiers a été effectuée et des erreurs ont été relevées.\n2) Nous allons appliquer la nouvelle procédure dès janvier.\n→ La mise en œuvre de la nouvelle procédure est prévue dès janvier.", "why": "الأسلوب الرسمي اختيار بين الفعل والاسم حسب الجمهور؛ الاسم مش أحسن دايمًا، هو أنسب في التقارير." }
 ]
},
{
 "id": "c2-connecteurs",
 "level": "C2",
 "skill": "core",
 "nav": "روابط الخطاب المتقدمة",
 "title": "Les connecteurs avancés: néanmoins، en revanche، dans la mesure où",
 "subtitle": "روابط بتبني الحجة، وكل واحد بسجل ومزاج",
 "blocks": [
  { "type": "p", "text": "الروابط المتقدمة هي اللي بتحوّل جمل متجاورة لحجة مترابطة. المشكلة مش إنك تعرف الكلمة، هي إنك تختار الرابط اللي بيقول العلاقة الصح: تعارض، نتيجة، إضافة، أو تفسير." },
  { "type": "h", "text": "التعارض" },
  { "type": "table", "head": ["الرابط", "السجل", "مثال"], "rows": [
   ["cependant", "محايد/رسمي", "Le projet est ambitieux ; cependant, il coûte cher."],
   ["néanmoins", "رسمي", "Les résultats sont bons ; néanmoins, des doutes subsistent."],
   ["toutefois", "رسمي", "Toutefois, cette solution reste risquée."],
   ["en revanche", "محايد، مقابلة", "Il est lent ; en revanche, il est très précis."],
   ["par contre", "محايد/شفهي", "Par contre, je ne suis pas d'accord."]
  ]},
  { "type": "h", "text": "النتيجة والسبب" },
  { "type": "ex", "items": [
   ["par conséquent", "بالتالي (رسمي)"],
   ["ainsi", "وهكذا (كتابي)"],
   ["c'est pourquoi", "ولهذا السبب"],
   ["étant donné que", "بما أن (سبب معلوم)"],
   ["du fait que", "من منطلق أن"],
   ["dans la mesure où", "بقدر ما / من حيث إن"],
   ["compte tenu de + اسم", "بالنظر إلى"]
  ]},
  { "type": "h", "text": "الإضافة والتخصيص" },
  { "type": "ex", "items": [
   ["en outre", "زيادة على ذلك (رسمي)"],
   ["de plus", "كمان (محايد)"],
   ["par ailleurs", "من ناحية أخرى"],
   ["notamment", "خصوصًا (تخصيص)"],
   ["en particulier", "على وجه الخصوص"],
   ["quant à", "أما بالنسبة لـ"]
  ]},
  { "type": "h", "text": "الشرط والغرض والتنازل" },
  { "type": "table", "head": ["الرابط", "المعنى", "المزاج"], "rows": [
   ["bien que", "مع إن", "+ subjonctif"],
   ["quoique", "مع إن (رسمي)", "+ subjonctif"],
   ["pour que / afin que", "عشان", "+ subjonctif"],
   ["à condition que", "بشرط أن", "+ subjonctif"],
   ["dans le but de + مصدر", "بهدف", "+ مصدر"],
   ["de peur que", "خوفًا من", "+ subjonctif (ne زائدة)"]
  ]},
  { "type": "note", "text": "قاعدة عملية: الروابط الظرفية (cependant، néanmoins، par conséquent، en outre) بعدها جملة عادية، والروابط الربطية (bien que، afin que، à condition que) بعدها subjonctif. والغلط الأشهر: «bien que + indicatif» — الصح `bien qu'il soit`." }
 ],
 "quiz": [
  { "q": "«Le projet est ambitieux ; ___, il coûte cher.»", "options": [{ "text": "bien que" }, { "text": "cependant" }, { "text": "afin que" }, { "text": "parce que" }], "answer": 1, "explain": "تعارض بين جملتين: cependant (ظرف)." },
  { "q": "«___ il soit fatigué, il continue.»", "options": [{ "text": "Bien que" }, { "text": "Cependant" }, { "text": "En revanche" }, { "text": "Par conséquent" }], "answer": 0, "explain": "bien que + subjonctif = مع إن." },
  { "q": "«Il pleut ; ___, nous sortons.»", "options": [{ "text": "néanmoins" }, { "text": "afin que" }, { "text": "notamment" }, { "text": "du fait que" }], "answer": 0, "explain": "néanmoins = مع ذلك (تعارض رسمي)." },
  { "q": "«Il est lent ; ___, il est très précis.» — مقابلة", "options": [{ "text": "en revanche" }, { "text": "en outre" }, { "text": "par conséquent" }, { "text": "afin que" }], "answer": 0, "explain": "en revanche = في المقابل." },
  { "q": "«___ les résultats, nous devons réviser le plan.» — بالنظر إلى", "options": [{ "text": "Compte tenu des" }, { "text": "Bien que les" }, { "text": "Afin que les" }, { "text": "Notamment les" }], "answer": 0, "explain": "compte tenu de + اسم = بالنظر إلى." },
  { "q": "أنهي جملة فيها غلط في المزاج؟", "options": [{ "text": "Bien qu'il soit tard, il travaille." }, { "text": "Bien qu'il est tard, il travaille." }, { "text": "Afin que nous puissions partir, finissons." }, { "text": "À condition qu'il vienne, nous commencerons." }], "answer": 1, "explain": "bien que + subjonctif: soit، مش est." }
 ],
 "exercises": [
  { "task": "اختار الرابط المناسب: néanmoins / par conséquent / en outre / dans la mesure où / notamment.", "hint": "حدد العلاقة: تعارض، نتيجة، إضافة، تحديد نطاق، ولا تخصيص؟", "code": "1) Le prix a baissé ; ___, les ventes ont augmenté. → par conséquent\n2) Le rapport est incomplet ; ___, il fournit des données utiles. → néanmoins\n3) Le plan prévoit des mesures ; ___, des contrôles réguliers. → en outre\n4) Cette méthode convient ___ elle respecte les délais. → dans la mesure où\n5) Plusieurs pays participent, ___ l'Égypte et le Maroc. → notamment", "why": "الرابط الصح بيخلي القارئ يمشي في الحجة من غير ما يتوقف." },
  { "task": "أعد كتابة الجمل دي بأسلوب كتابي راقٍ.", "hint": "استبدل لكن/لأن/كمان بالروابط الرسمية.", "code": "1) Le projet est bon, mais il coûte cher.\n→ Le projet est solide ; néanmoins, son coût reste élevé.\n2) Il est parti parce qu'il était fatigué.\n→ Il est parti du fait qu'il était fatigué.\n3) Nous avons aussi besoin de temps.\n→ En outre, nous avons besoin de temps.\n4) Il travaille beaucoup et il progresse.\n→ Il travaille beaucoup ; par conséquent, il progresse.", "why": "نفس المعنى بسجل أعلى؛ ودي المهارة اللي بتفرق في المقال الأكاديمي." }
 ]
},
{
 "id": "c2-accord",
 "level": "C2",
 "skill": "core",
 "nav": "تطابق participe passé",
 "title": "تطابق participe passé: القواعد اللي بتفلت",
 "subtitle": "avoir + مفعول سابق، الأفعال الانعكاسية، وen",
 "blocks": [
  { "type": "p", "text": "تطابق الـ participe passé من أكتر النقاط اللي بتفرق بين كتابة متوسطة وكتابة احترافية. القاعدة الأساسية بسيطة، لكن الحالات الاستثنائية — الأفعال الانعكاسية و`en` والمفعول غير المباشر — هي اللي بتوقع الكتير." },
  { "type": "h", "text": "القواعد الأساسية" },
  { "type": "table", "head": ["الحالة", "القاعدة", "مثال"], "rows": [
   ["مع être", "يتطابق مع الفاعل", "Elle est partie. / Ils sont venus."],
   ["مع avoir", "يتطابق مع المفعول المباشر لو جاي قبله", "Les lettres que j'ai écrites."],
   ["مع avoir بدون مفعول سابق", "ما بيتطابقش", "J'ai écrit des lettres."],
   ["الأفعال الانعكاسية", "يتطابق مع الفاعل لو الضمير مفعول مباشر", "Elle s'est lavée. (se = مفعول مباشر)"]
  ]},
  { "type": "h", "text": "الأفعال الانعكاسية: الحالة الحرجة" },
  { "type": "table", "head": ["الجملة", "الضمير", "التطابق"], "rows": [
   ["Elle s'est lavée.", "مفعول مباشر", "يتطابق: lavée"],
   ["Elle s'est lavé les mains.", "مفعول غير مباشر (les mains هو المفعول المباشر وجاي بعد)", "ما بيتطابقش: lavé"],
   ["Ils se sont parlé.", "parler à = غير مباشر", "ما بيتطابقش: parlé"],
   ["Ils se sont rencontrés.", "rencontrer qqn = مباشر", "يتطابق: rencontrés"],
   ["Elles se sont écrit des lettres.", "écrire à = غير مباشر", "ما بيتطابقش: écrit"]
  ]},
  { "type": "h", "text": "en والضمائر الأخرى" },
  { "type": "ex", "items": [
   ["Des livres, j'en ai lu beaucoup.", "مع en ما بيتطابقش: lu (مش lus)"],
   ["Combien de lettres as-tu écrit ?", "مع combien de ما بيتطابقش عادةً"],
   ["Je les ai vues hier.", "les = مفعول مباشر سابق → vues"],
   ["Il nous a vus dans la rue.", "nous = مفعول مباشر → vus"]
  ]},
  { "type": "h", "text": "حالات ثابتة" },
  { "type": "ex", "items": [
   ["ci-joint / ci-inclus", "ثابت قبل الاسم: Ci-joint les documents. — وممكن يتطابق بعده: Les documents ci-joints."],
   ["vu / excepté / y compris", "ثابت قبل الاسم: Vu les circonstances. / Excepté les enfants."],
   ["eu à + مصدر", "ثابت: J'ai eu à faire."]
  ]},
  { "type": "note", "text": "اختبار سريع: لو المفعول المباشر جاي قبل الفعل → تطابق. لو بعد الفعل → لا. ولو الفعل بياخد à (parler à، écrire à، téléphoner à) → الضمير غير مباشر → لا تطابق. الاختبار ده بيحل ٩٠٪ من الحالات." }
 ],
 "quiz": [
  { "q": "«Les lettres que j'ai ___ »", "options": [{ "text": "écrit" }, { "text": "écrites" }, { "text": "écrite" }, { "text": "écrits" }], "answer": 1, "explain": "que = مفعول مباشر سابق (lettres مؤنث جمع) → écrites." },
  { "q": "«Elle s'est ___ les mains.»", "options": [{ "text": "lavée" }, { "text": "lavé" }, { "text": "lavées" }, { "text": "lavés" }], "answer": 1, "explain": "les mains مفعول مباشر جاي بعد → مفيش تطابق." },
  { "q": "«Ils se sont ___ hier.» (rencontrer)", "options": [{ "text": "rencontré" }, { "text": "rencontrés" }, { "text": "rencontrées" }, { "text": "rencontrer" }], "answer": 1, "explain": "rencontrer qqn مباشر → تطابق مع الجمع المذكر." },
  { "q": "«Ils se sont ___ au téléphone.» (parler)", "options": [{ "text": "parlés" }, { "text": "parlé" }, { "text": "parlées" }, { "text": "parler" }], "answer": 1, "explain": "parler à = غير مباشر → لا تطابق." },
  { "q": "«Des livres, j'en ai ___ beaucoup.»", "options": [{ "text": "lus" }, { "text": "lu" }, { "text": "lues" }, { "text": "lue" }], "answer": 1, "explain": "مع en ما بيتطابقش: lu." },
  { "q": "«___ les documents» في أول الجملة", "options": [{ "text": "Ci-joint" }, { "text": "Ci-joints" }, { "text": "Ci-jointe" }, { "text": "Ci-jointees" }], "answer": 0, "explain": "ci-joint ثابت قبل الاسم؛ وبيتطابق لو جاء بعده." }
 ],
 "exercises": [
  { "task": "صحّح التطابق في الجمل دي.", "hint": "دوّر على المفعول المباشر: قبله ولا بعده؟ والضمير مباشر ولا غير مباشر؟", "code": "1) Les photos que j'ai pris sont belles. → Les photos que j'ai prises sont belles.\n2) Elle s'est lavé les cheveux. → ✓ (صح: المفعول المباشر بعد الفعل)\n3) Ils se sont téléphoné hier. → ✓ (صح: téléphoner à)\n4) Les fleurs, je les ai acheté hier. → Les fleurs, je les ai achetées hier.\n5) Des erreurs, il en a fait beaucoup. → ✓ (صح: مع en لا تطابق)", "why": "التطابق مش ذوق، هو قاعدة قابلة للاختبار: مكان المفعول ونوعه." },
  { "task": "اكتب أربع جمل: واحدة بتطابق مع الفاعل (être)، وواحدة مع مفعول سابق، وواحدة انعكاسية بتطابق، وواحدة انعكاسية من غير تطابق.", "hint": "استخدم être، avoir + que، se laver، وse parler.", "code": "1) Elle est partie tôt. (être → تطابق مع الفاعل)\n2) Les livres que j'ai lus étaient passionnants. (avoir + مفعول سابق)\n3) Elles se sont regardées dans le miroir. (انعكاسي مباشر → تطابق)\n4) Ils se sont écrit pendant des années. (écrire à → لا تطابق)", "why": "الأربع حالات دي هي اللي بتغطي أغلب أخطاء التطابق في الامتحانات." }
 ]
},
{
 "id": "c2-listen",
 "level": "C2",
 "skill": "listening",
 "nav": "استماع: نقاش فكري",
 "title": "🎧 استماع: نقاش فكري",
 "subtitle": "اسمع نقاش فلسفي عن معنى الحياة",
 "blocks": [
  { "type": "p", "text": "النقاشات الفكرية هي قمة C2. اللغة فلسفية والأفكار عميقة. اسمع للفكرة العامة الأول، وبعدين للحجج الفلسفية." },
  { "type": "p", "text": "La question du sens de la vie traverse toute l'histoire de la philosophie. Les existentialistes, comme Sartre, affirment que l'existence précède l'essence : nous sommes d'abord jetés dans le monde, et c'est à nous de créer notre propre sens. Les stoïciens, au contraire, soutiennent que le bonheur réside dans l'acceptation de ce qui ne dépend pas de nous. Quant aux épicuriens, ils voient le bonheur dans la recherche du plaisir modéré et de l'amitié. Chaque école propose une voie, mais aucune ne détient la vérité absolue.", "ar": "سؤال معنى الحياة بيمر عبر تاريخ الفلسفة كله. الوجوديين، زي سارتر، بيقولوا إن الوجود بيسبق الجوهر: إحنا بنترمي في العالم الأول، وبعدين علينا نخلق معنى حياتنا. الرواقيين، بالعكس، بيؤكدوا إن السعادة في قبول اللي مش في إيدينا. أما الأبيقوريين، فبيشوفوا السعادة في البحث عن المتعة المعتدلة والصداقة. كل مدرسة بتقدم طريق، بس ولا واحدة عندها الحقيقة المطلقة." },
  { "type": "h", "text": "مفردات فلسفية" },
  { "type": "table", "head": ["الفرنسي", "المعنى"], "rows": [
   ["le sens de la vie", "معنى الحياة"],
   ["l'existence précède l'essence", "الوجود بيسبق الجوهر"],
   ["jeté dans le monde", "مرمي في العالم"],
   ["les stoïciens", "الرواقيين"],
   ["les épicuriens", "الأبيقوريين"],
   ["détenir la vérité", "يملك الحقيقة"]
  ]}
 ],
 "quiz": [
  { "q": "النقاش عن إيه؟", "options": [{ "text": "تاريخ فرنسا" }, { "text": "معنى الحياة" }, { "text": "الأكل الفرنسي" }, { "text": "السفر" }], "answer": 1, "explain": "la question du sens de la vie." },
  { "q": "الوجوديين بيقولوا إيه؟", "options": [{ "text": "الجوهر بيسبق الوجود" }, { "text": "الوجود بيسبق الجوهر" }, { "text": "السعادة في المتعة" }, { "text": "السعادة في القبول" }], "answer": 1, "explain": "l'existence précède l'essence." },
  { "q": "الرواقيين بيقولوا إيه؟", "options": [{ "text": "السعادة في المتعة" }, { "text": "السعادة في القبول" }, { "text": "الوجود بيسبق الجوهر" }, { "text": "مفيش معنى" }], "answer": 1, "explain": "le bonheur réside dans l'acceptation de ce qui ne dépend pas de nous." },
  { "q": "الأبيقوريين بيقولوا إيه؟", "options": [{ "text": "السعادة في المتعة المعتدلة" }, { "text": "السعادة في القبول" }, { "text": "الوجود بيسبق الجوهر" }, { "text": "مفيش معنى" }], "answer": 0, "explain": "le bonheur dans la recherche du plaisir modéré et de l'amitié." },
  { "q": "رأي المتحدث؟", "options": [{ "text": "الوجوديين صح" }, { "text": "الرواقيين صح" }, { "text": "ولا مدرسة عندها الحقيقة المطلقة" }, { "text": "مفيش رأي" }], "answer": 2, "explain": "aucune ne détient la vérité absolue." },
  { "q": "`jeté dans le monde` معناها؟", "options": [{ "text": "مرمي في العالم" }, { "text": "مسافر في العالم" }, { "text": "حاكم العالم" }, { "text": "مشي من العالم" }], "answer": 0, "explain": "jeté = مرمي (استعارة وجودية)." }
 ],
 "exercises": [
  { "task": "اكتب بالفرنسي: موقف كل مدرسة من التلاتة في جملة، ونقطة الاختلاف الجوهرية بينهم، والميل الضمني للمتحدث.", "hint": "الاختلاف الجوهري في مصدر المعنى: بيتصنع، بيتقبّل، ولا بيتعاش؟", "code": "L'existentialisme crée le sens, le stoïcisme l'accepte, l'épicurisme le savoure. Le désaccord porte sur la source du sens. Implicitement, le locuteur semble pencher pour une synthèse personnelle.", "why": "التمييز بين مواقف متداخلة والتقاط الميل الضمني هو مستوى C2 في الاستماع." },
  { "task": "اكتب رأيك في معنى الحياة في 3 جمل.", "hint": "À mon sens... Il est indéniable que... Cependant...", "code": "À mon sens, le sens de la vie est personnel. Il est indéniable que chacun doit trouver sa propre voie. Cependant, l'amitié est universelle.", "why": "التعبير عن الرأي الفلسفي مهارة C2." }
 ]
},
{
 "id": "c2-read",
 "level": "C2",
 "skill": "reading",
 "nav": "قراءة: نص فلسفي",
 "title": "📖 قراءة: نص فلسفي",
 "subtitle": "اقرا نص فلسفي عن الحرية والمسؤولية",
 "blocks": [
  { "type": "p", "text": "النصوص الفلسفية هي قمة C2. النص ده عن الحرية والمسؤولية عند سارتر." },
  { "type": "p", "text": "Pour Jean-Paul Sartre, l'homme est condamné à être libre. Cette liberté, loin d'être un cadeau, est un fardeau : nous sommes entièrement responsables de nos choix, sans excuse ni alibi. Il n'existe pas de nature humaine prédéfinie qui déterminerait nos actions. Nous sommes ce que nous faisons, rien de plus, rien de moins. Cette responsabilité absolue peut sembler écrasante, mais elle est aussi libératrice : si nous sommes responsables de tout, alors nous pouvons tout changer. La liberté n'est pas un état, c'est un devenir.", "ar": "عند جان بول سارتر، الإنسان محكوم عليه بالحرية. الحرية دي، بعيد عن كونها هدية، هي عبء: إحنا مسؤولين تماماً عن اختياراتنا، من غير عذر ولا حجة. مفيش طبيعة بشرية محددة مسبقاً بتحدد أفعالنا. إحنا اللي بنعمله، لا أكتر ولا أقل. المسؤولية المطلقة دي ممكن تبان مرهقة، بس هي كمان محررة: لو إحنا مسؤولين عن كل حاجة، يبقى نقدر نغير كل حاجة. الحرية مش حالة، هي عملية مستمرة." },
  { "type": "h", "text": "مفردات فلسفية" },
  { "type": "table", "head": ["الفرنسي", "المعنى"], "rows": [
   ["condamné à être libre", "محكوم عليه بالحرية"],
   ["un fardeau", "عبء"],
   ["sans excuse ni alibi", "من غير عذر ولا حجة"],
   ["prédéfini", "محدد مسبقاً"],
   ["écrasant", "مرهق / ساحق"],
   ["libérateur", "محرر"],
   ["un devenir", "عملية مستمرة / صيرورة"]
  ]}
 ],
 "quiz": [
  { "q": "النص عن إيه؟", "options": [{ "text": "تاريخ فرنسا" }, { "text": "الحرية والمسؤولية" }, { "text": "الأكل الفرنسي" }, { "text": "السفر" }], "answer": 1, "explain": "la liberté et la responsabilité chez Sartre." },
  { "q": "`L'homme est condamné à être libre` معناها؟", "options": [{ "text": "الإنسان حر" }, { "text": "الإنسان محكوم عليه بالحرية" }, { "text": "الإنسان مش حر" }, { "text": "الإنسان عايز حرية" }], "answer": 1, "explain": "condamné = محكوم عليه: الحرية إجبارية مش اختيارية." },
  { "q": "الحرية عند سارتر؟", "options": [{ "text": "هدية" }, { "text": "عبء" }, { "text": "سهلة" }, { "text": "مفيش حرية" }], "answer": 1, "explain": "loin d'être un cadeau, c'est un fardeau." },
  { "q": "`Nous sommes ce que nous faisons` معناها؟", "options": [{ "text": "إحنا اللي بنفكر فيه" }, { "text": "إحنا اللي بنعمله" }, { "text": "إحنا اللي بنقوله" }, { "text": "إحنا اللي بنحلم بيه" }], "answer": 1, "explain": "نحن أفعالنا: الهوية من الاختيارات." },
  { "q": "الحرية محررة ليه؟", "options": [{ "text": "لأنها سهلة" }, { "text": "لأنها بتخلينا نغير كل حاجة" }, { "text": "لأنها مش موجودة" }, { "text": "لأنها هدية" }], "answer": 1, "explain": "si nous sommes responsables de tout, alors nous pouvons tout changer." },
  { "q": "`La liberté n'est pas un état, c'est un devenir` معناها؟", "options": [{ "text": "الحرية حالة ثابتة" }, { "text": "الحرية عملية مستمرة" }, { "text": "الحرية مش موجودة" }, { "text": "الحرية سهلة" }], "answer": 1, "explain": "devenir = صيرورة / عملية مستمرة." }
 ],
 "exercises": [
  { "task": "اكتب بالفرنسي: أطروحة سارتر في جملة، والمفارقة (paradoxe) اللي بيقدمها النص، وتقييمك النقدي في جملة.", "hint": "المفارقة: الحرية عبء ومحررة في نفس الوقت.", "code": "Sartre soutient que la liberté est une responsabilité absolue. Le paradoxe : ce qui nous pèse est aussi ce qui nous libère. Critique : cette vision ignore les contraintes sociales réelles.", "why": "القراءة في C2 بتطلب التقاط المفارقة والتقييم النقدي، مش التلخيص." },
  { "task": "اكتب رأيك في الحرية والمسؤولية في 3 جمل.", "hint": "À mon sens... Il est indéniable que... Cependant...", "code": "À mon sens, la liberté est un fardeau nécessaire. Il est indéniable que nous sommes responsables de nos choix. Cependant, cette responsabilité est aussi libératrice.", "why": "التعبير عن الرأي الفلسفي مهارة C2." }
 ]
},
{
 "id": "c2-write",
 "level": "C2",
 "skill": "writing",
 "nav": "كتابة: نص أدبي",
 "title": "✍️ كتابة: نص أدبي",
 "subtitle": "اكتب نص أدبي قصير بأسلوب فني",
 "blocks": [
  { "type": "p", "text": "الكتابة الأدبية في C2 بتتطلب إبداع وأسلوب فني. مش مجرد معلومات، لكن تعبير فني عن تجربة أو فكرة." },
  { "type": "h", "text": "تقنيات أدبية" },
  { "type": "list", "items": [
   "الوصف الحسي: استخدم الحواس الخمس (البصر، السمع، الشم، اللمس، الذوق).",
   "الإيقاع: تنويع طول الجمل (قصيرة وطويلة).",
   "الصور البلاغية: استعارات وتشبيهات أصلية.",
   "الحوار الداخلي: أفكار الشخصية بدون كلام.",
   "البداية في المنتصف: ابدأ في وسط الحدث مش من البداية."
  ]},
  { "type": "h", "text": "مثال أدبي" },
  { "type": "p", "text": "Le café fumant entre mes mains, je regarde la ville s'éveiller. Le Caire, cette ville qui ne dort jamais, respire lentement ce matin. Les klaxons sont encore lointains, et le soleil se lève doucement sur le Nil. Je pense à toi, qui es partie il y a un an. Le temps passe, mais certains souvenirs restent, comme le goût du café amer sur la langue.", "ar": "القهوة بتتبخر في إيديا، وأنا ببص على المدينة وهي بتصحى. القاهرة، المدينة اللي مبتنامش أبدًا، بتتنفس ببطء الصبح ده. البوري لسه بعيد، والشمس بتطلع بهدوء على النيل. بفكر فيكي، إنتي اللي مشيتي من سنة. الوقت بيعدي، بس بعض الذكريات بتفضل، زي طعم القهوة المرة على اللسان." },
  { "type": "ex", "task": "اكتب فقرة أدبية قصيرة (4 جمل) عن ذكرى مهمة.", "hint": "وصف حسي، إيقاع، صورة بلاغية.", "code": "La pluie tombe sur la fenêtre. Je me souviens de ce jour-là. Ton rire résonne encore dans ma tête. Le temps passe, mais certains moments restent.", "why": "الكتابة الأدبية هي قمة C2." }
 ],
 "quiz": [
  { "q": "أهم تقنية أدبية؟", "options": [{ "text": "السرعة" }, { "text": "الوصف الحسي" }, { "text": "الطول" }, { "text": "الترجمة" }], "answer": 1, "explain": "الوصف الحسي = الحواس الخمس." },
  { "q": "الإيقاع في الكتابة؟", "options": [{ "text": "جمل طويلة بس" }, { "text": "جمل قصيرة بس" }, { "text": "تنويع طول الجمل" }, { "text": "مش مهم" }], "answer": 2, "explain": "تنويع طول الجمل = إيقاع." },
  { "q": "البداية في المنتصف؟", "options": [{ "text": "ابدأ من البداية" }, { "text": "ابدأ في وسط الحدث" }, { "text": "ابدأ من النهاية" }, { "text": "مش مهم" }], "answer": 1, "explain": "in medias res = ابدأ في وسط الحدث." },
  { "q": "`Le café fumant entre mes mains` تقنية إيه؟", "options": [{ "text": "وصف حسي" }, { "text": "مبالغة" }, { "text": "تلطيف" }, { "text": "تشبيه" }], "answer": 0, "explain": "وصف حسي: البصر واللمس والشم." },
  { "q": "`certains souvenirs restent, comme le goût du café amer` أسلوب إيه؟", "options": [{ "text": "استعارة" }, { "text": "تشبيه" }, { "text": "مبالغة" }, { "text": "تلطيف" }], "answer": 1, "explain": "comme = زي: تشبيه بين الذكريات وطعم القهوة." },
  { "q": "الحوار الداخلي؟", "options": [{ "text": "كلام بين شخصين" }, { "text": "أفكار الشخصية بدون كلام" }, { "text": "كلام بصوت عالي" }, { "text": "مش مهم" }], "answer": 1, "explain": "الحوار الداخلي = stream of consciousness." }
 ],
 "exercises": [
  { "task": "اكتب فقرة أدبية (6 جمل) عن ذكرى أو مكان مهم.", "hint": "وصف حسي، إيقاع، صورة بلاغية.", "code": "La pluie tombe. Je me souviens. Ton rire résonne. Le temps passe. Certains moments restent. Comme le goût du café.", "why": "الكتابة الأدبية هي قمة C2." },
  { "task": "حوّل الجملة العادية دي لأدبية: `Je me souviens de ce jour.`", "hint": "زود وصف حسي وصورة بلاغية.", "code": "Ce jour-là reste gravé dans ma mémoire, comme une empreinte sur le sable que la mer ne peut pas effacer.", "why": "التحويل من عادي لأدبي مهارة C2." }
 ]
},
{
 "id": "c2-speak",
 "level": "C2",
 "skill": "speaking",
 "nav": "كلام: نقاش فلسفي",
 "title": "🗣️ كلام: نقاش فلسفي",
 "subtitle": "شارك في نقاش فلسفي عميق بالفرنسي",
 "blocks": [
  { "type": "p", "text": "النقاش الفلسفي في C2 بيتطلب فهم عميق للأفكار المجردة والقدرة على التعبير عنها بأسلوب راقي." },
  { "type": "h", "text": "تعبيرات فلسفية" },
  { "type": "list", "items": [
   "`D'un point de vue philosophique...` = من وجهة نظر فلسفية...",
   "`Il convient de se demander si...` = من المناسب نتساءل إذا...",
   "`Cette question renvoie à...` = السؤال ده بيرجع لـ...",
   "`Dans une certaine mesure...` = لحد ما...",
   "`Il serait réducteur de penser que...` = هيبقى تبسيط لو فكرنا إن...",
   "`En définitive, la question reste ouverte.` = في النهاية، السؤال لسه مفتوح."
  ]},
  { "type": "speak", "en": "D'un point de vue philosophique, la liberté est un paradoxe. Il convient de se demander si nous sommes vraiment libres. Dans une certaine mesure, oui. Mais il serait réducteur de penser que la liberté est absolue. En définitive, la question reste ouverte.", "ar": "من وجهة نظر فلسفية، الحرية مفارقة. من المناسب نتساءل إذا كنا فعلاً أحرار. لحد ما، أيوه. بس هيبقى تبسيط لو فكرنا إن الحرية مطلقة. في النهاية، السؤال لسه مفتوح." }
 ],
 "quiz": [
  { "q": "`D'un point de vue philosophique` معناها؟", "options": [{ "text": "من وجهة نظر فلسفية" }, { "text": "من وجهة نظري" }, { "text": "من وجهة نظرك" }, { "text": "من وجهة نظرنا" }], "answer": 0, "explain": "تعبير رسمي: من وجهة نظر فلسفية." },
  { "q": "`Il convient de se demander si` معناها؟", "options": [{ "text": "من السهل نتساءل" }, { "text": "من المناسب نتساءل" }, { "text": "من الصعب نتساءل" }, { "text": "مش مهم نتساءل" }], "answer": 1, "explain": "Il convient de = من المناسب / من الواجب." },
  { "q": "`Dans une certaine mesure` معناها؟", "options": [{ "text": "تماماً" }, { "text": "لحد ما" }, { "text": "أبداً" }, { "text": "دايمًا" }], "answer": 1, "explain": "dans une certaine mesure = لحد ما / جزئياً." },
  { "q": "`Il serait réducteur de penser que` معناها؟", "options": [{ "text": "هيبقى صح لو فكرنا" }, { "text": "هيبقى تبسيط لو فكرنا" }, { "text": "هيبقى غلط لو فكرنا" }, { "text": "هيبقى صعب لو فكرنا" }], "answer": 1, "explain": "réducteur = تبسيطي / مختزل." },
  { "q": "`En définitive` معناها؟", "options": [{ "text": "في البداية" }, { "text": "في النهاية / في المحصلة" }, { "text": "في النص" }, { "text": "في الختام" }], "answer": 1, "explain": "en définitive = في النهاية / في المحصلة (رسمي)." },
  { "q": "النقاش الفلسفي بيتطلب إيه؟", "options": [{ "text": "السرعة" }, { "text": "الفهم العميق للأفكار المجردة" }, { "text": "الصوت العالي" }, { "text": "الكلام الكتير" }], "answer": 1, "explain": "النقاش الفلسفي = فهم عميق + تعبير راقي." }
 ],
 "exercises": [
  { "task": "سجل صوتك وانت بتشارك في نقاش فلسفي (دقيقتين) عن موضوع تختاره.", "hint": "D'un point de vue... Il convient de... En définitive...", "code": "سجل، اسمع، صحح.", "why": "النقاش الفلسفي هو قمة مهارة الكلام." },
  { "task": "اكتب رأيك الفلسفي في سؤال كبير (5 جمل).", "hint": "D'un point de vue philosophique... Dans une certaine mesure... En définitive...", "code": "D'un point de vue philosophique, la liberté est un paradoxe. Dans une certaine mesure, nous sommes libres. Mais il serait réducteur de penser que la liberté est absolue. En définitive, la question reste ouverte.", "why": "التعبير الفلسفي هو قمة C2." }
 ]
}
);
