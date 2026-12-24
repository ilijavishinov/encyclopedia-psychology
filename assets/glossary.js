/* Glossary of technical terms. lib.js loads this file and underlines the first occurrence of each
 * term in every paragraph of a lesson; hovering (or tapping) shows the definition and a link to the page
 * that covers the concept (if any). Add terms with tools/add_glossary.py, change them with tools/edit_glossary.py.
 * G("name|alias|alias", "plain-language definition", "page-slug")
 * Plurals ("…s", "…es", "…ies") are matched automatically. ALL-CAPS acronyms and one-word names with
 * capitals inside (pH, LiDAR) match only in exactly that spelling. */
(function () {
  const out = [];
  const G = (names, def, slug) => out.push({ names: names.split("|"), def, slug: slug || "" });

  G("levels of analysis|level of analysis", "Describing one behaviour at several complementary levels at once: biological (genes, hormones, brain), psychological (thoughts, memories, habits), social and cultural.", "what-is-psychology");
  G("biopsychosocial model|biopsychosocial", "George Engel's 1977 view that health and behaviour arise from biological, psychological and social factors acting together, not from one of them alone.", "what-is-psychology");
  G("availability heuristic", "Judging how common or likely something is by how easily examples come to mind; vivid or recent cases make events seem more frequent than they are.", "what-is-psychology");
  G("hindsight bias|knew-it-all-along effect", "After learning an outcome, people overestimate how predictable it was (\"I knew it all along\"); one of the best-replicated biases in judgment.", "what-is-psychology");
  G("behaviourism|behaviorism", "The school of psychology, founded by John B. Watson in 1913, that studies only observable behaviour and how it is shaped by the environment, not inner mental states.", "what-is-psychology");
  G("cognitive revolution", "The shift in the 1950s and 1960s back to studying the mind (memory, attention, language, reasoning) as information processing that can be tested with experiments.", "what-is-psychology");
  G("anecdotal evidence", "Evidence from individual stories or cases that happened to be noticed or remembered; even when every story is true, the selection can give a badly distorted picture.", "what-is-psychology");
  G("random sample|random sampling", "A sample in which every member of the population has the same chance of being chosen, so that its averages are unbiased estimates of the population's.", "what-is-psychology");
  G("standard error|SE", "How far an estimate (such as an average or a difference) typically lands from the true value by chance alone; it shrinks with the square root of the sample size.", "what-is-psychology");
  G("standard deviation|SD", "The usual measure of spread: roughly the typical distance of a score from the average. Psychology often expresses effects in SD units so that different scales can be compared.", "effect-size-power");
  G("informed consent", "Agreement to take part in research given freely by a person who has been told what will happen, its risks and benefits, and that they may stop at any time.", "experiments");
  G("debriefing", "Explaining the true purpose of a study to participants afterwards, especially when deception was used, and checking that they leave without lasting harm.", "experiments");
  G("correlation|correlation coefficient|Pearson's r", "A number from −1 to +1 that measures how closely two variables rise and fall together along a straight line; it says nothing by itself about cause.", "correlation-causation");
  G("confounder|confounding variable|third variable|confound", "A variable that influences both the supposed cause and the outcome, so that the two are correlated even if one does not affect the other.", "correlation-causation");
  G("reverse causation", "When the supposed effect is actually the cause: Y influences X rather than X influencing Y.", "correlation-causation");
  G("partial correlation", "The correlation between two variables that remains when a third variable is held fixed statistically.", "correlation-causation");
  G("causal diagram|directed acyclic graph|DAG", "A drawing of variables as boxes and causes as arrows, used to decide which variables must be controlled to estimate a causal effect and which must not.", "correlation-causation");
  G("Simpson's paradox", "A pattern in which a relationship seen in the whole data reverses or vanishes inside every subgroup, because a third variable is distributed unevenly between groups.", "correlation-causation");
  G("collider bias|collider", "A false correlation created by selecting or controlling for a variable that is caused by both of the variables being compared.", "correlation-causation");
  G("delay of gratification|marshmallow test", "Choosing a larger later reward over a smaller immediate one; Walter Mischel's marshmallow test measured how long young children could wait.", "correlation-causation");
  G("linear regression|least squares|ordinary least squares", "Fitting a straight line (or plane) through data by minimising the squared vertical misses; with several predictors it estimates each one's effect with the others held fixed.", "correlation-causation");
  G("randomised experiment|randomized experiment|true experiment", "A study in which the researcher deliberately changes one variable and assigns participants to conditions by chance, so that differences in the outcome can be attributed to that change.", "experiments");
  G("independent variable", "The variable an experimenter deliberately changes (for example, course or no course).", "experiments");
  G("dependent variable", "The outcome an experiment measures to see whether the independent variable affected it.", "experiments");
  G("control group", "The group in an experiment that does not receive the treatment (or receives a comparison activity), giving a baseline to compare with.", "experiments");
  G("random assignment|randomisation|randomization", "Allocating participants to conditions by chance (coin, shuffle, computer), so that all their other characteristics are balanced between groups on average.", "experiments");
  G("selection bias", "A distortion that arises when the people in the groups being compared differ systematically, for example because they chose their group themselves.", "experiments");
  G("double-blind", "A design in which neither the participants nor the people running or scoring the study know who is in which condition.", "experiments");
  G("demand characteristics", "Cues in a study that tell participants what the researcher expects, which can change their behaviour (Martin Orne, 1962).", "experiments");
  G("active control group|active control", "A control group that receives a comparable activity (same time and attention, without the active ingredient), so that only the ingredient differs.", "experiments");
  G("quasi-experiment|quasi-experimental", "A comparison of a treated and an untreated group in which the groups were not formed by random assignment.", "experiments");
  G("randomised controlled trial|randomized controlled trial|RCT|randomised trial|randomized trial", "An experiment that compares a treatment with a control condition in groups formed by random assignment; the standard test of therapies and interventions.", "experiments");
  G("Stanford Prison Experiment", "Philip Zimbardo's 1971 role-play study of student \"guards\" and \"prisoners\", stopped after six days; it lacked controls, the guards were coached, and it is now regarded as a demonstration rather than evidence.", "experiments");
  G("placebo", "An inactive treatment given so that the comparison group has the same expectations and attention as the treated group.", "experiments");
  G("effect size", "A measure of how big an effect is, rather than only whether it exists, for example Cohen's d or a correlation r.", "effect-size-power");
  G("Cohen's d|standardised mean difference|standardized mean difference", "The difference between two group averages divided by the spread of scores within the groups; 0.2, 0.5 and 0.8 are Cohen's rough \"small, medium, large\".", "effect-size-power");
  G("statistical power|power analysis", "The probability that a study detects an effect that is really there; it grows with the effect size and the sample size.", "effect-size-power");
  G("pooled standard deviation", "The within-group spread of scores averaged over the groups being compared, used as the unit of Cohen's d.", "effect-size-power");
  G("type II error|false negative", "Missing a real effect: the study comes out non-significant although the effect exists. Its probability is one minus the power.", "effect-size-power");
  G("type I error|false positive|false-positive", "Declaring an effect significant when there is none; with a significance level of 0.05 it happens in about 5 % of tests of a null effect.", "effect-size-power");
  G("significance level|alpha level", "The false-positive rate a test accepts, conventionally α = 0.05: a result is called significant if data this extreme would occur less than 5 % of the time with no real effect.", "effect-size-power");
  G("statistically significant|statistical significance", "Unlikely to arise by chance alone if there were no real effect (p below the significance level); it does not mean large or important.", "effect-size-power");
  G("p-value|p value", "The probability of data at least as extreme as those observed if there were no real effect; small p-values count as evidence against \"no effect\".", "effect-size-power");
  G("winner's curse|type M error", "The tendency of results that pass a significance filter, especially in small studies, to overestimate the true size of the effect.", "effect-size-power");
  G("confidence interval", "A range computed from the data that, with the stated confidence (usually 95 %), is expected to contain the true value; it shows the size and the uncertainty of an estimate together.", "effect-size-power");
  G("t-test|t test", "A test that compares averages (two groups, or one group with a value) by dividing the difference by its standard error and checking it against the t distribution.", "effect-size-power");
  G("replication crisis|reproducibility crisis", "The discovery, in the 2010s, that many published findings in psychology and other fields did not come out again when the studies were repeated carefully.", "replication-crisis");
  G("positive predictive value|PPV", "The share of positive (here: significant, published) results that are actually true.", "replication-crisis");
  G("publication bias|file-drawer problem", "The tendency for significant results to be published and non-significant ones to stay unpublished, which distorts what the literature shows.", "replication-crisis");
  G("p-hacking|researcher degrees of freedom|flexible analysis", "Trying different outcomes, covariates, exclusions or sample sizes until a result becomes significant; it raises the real false-positive rate far above the nominal 5 %.", "replication-crisis");
  G("pre-registration|preregistration|pre-registered|preregistered", "Recording hypotheses, sample size and analysis plan in a public, time-stamped document before collecting data.", "replication-crisis");
  G("registered report", "A journal format in which the study is reviewed and accepted on its question and methods before the results are known.", "replication-crisis");
  G("ego depletion", "The idea that self-control draws on a limited resource that a first effortful task uses up; large pre-registered multi-lab replications found effects close to zero.", "replication-crisis");
  G("power posing|power pose", "The claim that holding an expansive posture briefly changes hormones and risk-taking; a large replication found only an effect on how powerful people say they feel.", "replication-crisis");
  G("behavioural priming|behavioral priming", "The claim that incidental exposure to words or images (for example about old age) changes later behaviour (for example walking speed); many such effects failed to replicate.", "replication-crisis");
  G("meta-analysis|meta-analyses", "A statistical summary that combines the results of many studies of the same question into one overall estimate of the effect.", "replication-crisis");
  G("Reproducibility Project", "The Open Science Collaboration's 2015 repetition of 100 psychology studies, in which 36 % of replications were significant and effect sizes halved.", "replication-crisis");

  window.GLOSSARY = out;
})();
