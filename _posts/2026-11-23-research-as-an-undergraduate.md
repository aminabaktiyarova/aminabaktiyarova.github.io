---
title: "Undergraduate Research for Funded Master's and PhD Applications"
date: 2026-11-23
tags: [research, applications]
description: >-
  What a funded master's or PhD place pays, how a bachelor's student builds the
  research record those applications ask for, and the eligibility rules set by
  country of enrollment.
---

A funded master's or PhD place costs the student no tuition and pays a monthly stipend or salary. Applications for these places ask for a research record: the projects described in a statement of purpose, letters from the people who supervised them, and in some fields a writing sample or a list of released data and code. A bachelor's student with no position in a laboratory can build part of that record from published data.

## Bedaquiline and clofazimine MIC atlas

Bedaquiline and clofazimine treat drug-resistant tuberculosis. In *Mycobacterium tuberculosis*, mutations in the genes Rv0678 and pepQ are linked to resistance to both drugs, and mutations in atpE to bedaquiline resistance. The minimum inhibitory concentration (MIC) is the lowest drug concentration that stops the bacteria growing in a laboratory test. In 2026 I released an open atlas that measures how far each class of mutation in these genes shifts the two MICs, where the data support an estimate.

The source data are the [CRyPTIC Consortium Dataset v3.4.0](https://doi.org/10.5281/zenodo.15680920), published May 21, 2025 under CC BY 4.0, in which 53,897 samples have both whole genome sequencing and phenotypic drug susceptibility data. The [analysis cohort](/research/tb-drug-resistance/) is the 15,158 isolates with both a sequence and MIC measurements, 171 of them bedaquiline-resistant and 683 clofazimine-resistant. The consortium's [2022 data compendium](https://pmc.ncbi.nlm.nih.gov/articles/PMC9363010/), 12,289 isolates from 23 countries with MICs to 13 drugs measured in a single assay, states that the data are enriched for rare resistance-associated variants and that the compendium is not suitable for measuring prevalence. The [atlas record](https://zenodo.org/records/23194535) carries the same restriction: no count or proportion in it is a prevalence estimate for any population.

The work is computational and adds no new laboratory measurement.

1. Each isolate is assigned to a group from its mutations alone: no mutation in the three genes, a single mutation of one class (substitution, frameshift, stop codon, gene deletion, in-frame insertion or deletion, promoter change), or an uncertain call.

2. An MIC plate tests a series of doubling concentrations, so every reading is a range, and many readings fall below the lowest concentration on the plate. Each group's MIC distribution is estimated by a method that takes each reading as the range it is.

3. Isolates sharing a collection site, a sublineage and a mutation count as one cluster, because isolates from one outbreak are not independent evidence.

4. The cohort was split by collection date. The main effect was measured on the earlier half, the expected result for the later half was published in the repository before that half was analyzed, and the later half matched it: loss-of-function mutations in Rv0678 raised the bedaquiline MIC by 2.43 doublings in the earlier half and 2.55 in the later half, against a published interval of 1.60 to 3.22.

The release is twelve tables with a report for each, version 1.0.0, published on [Zenodo](https://zenodo.org/records/23194535) on October 6, 2026 under CC BY 4.0, DOI 10.5281/zenodo.23194535. The pipeline that produces them is in a [GitHub repository](https://github.com/aminabaktiyarova/bdq-cfz-mic-atlas) under an MIT license. It redistributes none of the CRyPTIC data, and each user downloads the dataset from the consortium's record.

## Release contents and checks

A reader without laboratory access can check the release itself:

- The provenance record gives the dataset version, its license, the file inventory, checksums and the schema discrepancies found.

- The tests run against a synthetic dataset with planted ground truth, and each test was checked by breaking the code it covers.

- No WHO catalogue content and none of the three restricted CRyPTIC tables appear in any released file.

- The twelve tables report a fitted MIC shift with an interval where the data support one, and counts where they do not.

The release contains no laboratory work, since CRyPTIC partner laboratories measured every MIC, and no peer review, since a Zenodo deposit is a dataset release. Of the 217 distinct mutations in the cohort, 4 carry enough independent evidence for a mutation-level shift, and the other 213 are reported with their counts. A mutation seen in one clonal cluster is one independent observation, whatever its isolate count.

## Routes into undergraduate research

A research record can start in a university course, in a research group, in a funded summer program abroad, or in independent work on published data.

| Route                                           | What it produces                                                                                     | Limits                                                                                                       |
|-------------------------------------------------|------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------|
| Thesis or course project at the home university | A written output with a named supervisor who can describe the work in a letter                        | Scope and length set by the curriculum                                                                        |
| Assistant place in a university research group  | Training on instruments or code, a letter from the group leader, co-authorship in some groups         | Depends on a group with space and funding; paid or volunteer, by the group's budget                           |
| Funded summer research program abroad           | Two to three months full time on one project, with a stipend                                          | Eligibility set by country of enrollment or citizenship; applications close in the fall or winter before    |
| Independent work on published data              | A citable release under the student's own name, with no admission step                                | No supervisor to write a letter; no peer review and no laboratory training                                    |
{: .data}

The United States sites of Amgen Scholars and RISE Germany admit only students enrolled at universities in named countries. The Amgen Foundation [reports](https://www.amgen.com/stories/2025/11/amgen-foundation-renews-commitment-to-signature-amgen-scholars-program) over 5,800 Amgen Scholars alumni across 19 programmatic years, and 26 host institutions in the phase running through 2027.

| Program                                                                                                                                                  | Who may apply                                                                                                                                                                                                                                                                                                       | What it pays                                                                                                                                                                       | Dates                                                                                                            |
|------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------|
| Amgen Scholars, United States sites ([Johns Hopkins](https://krieger.jhu.edu/ursca/visitor-programs/amgen-scholars-program), [Harvard](https://uraf.harvard.edu/amgen-scholars)) | United States citizens and permanent residents enrolled at accredited four-year institutions in the United States, Puerto Rico or United States territories: sophomores with three semesters or four quarters completed, juniors, and non-graduating seniors; Harvard states that international students are ineligible | Set by each host site                                                                                                                                                              | 10 weeks at Johns Hopkins and Harvard; each site posts its own deadline                                           |
| [Amgen Scholars, Kyoto University](https://www.kyoto-u.ac.jp/en/news/2026-11-02)                                                                          | Undergraduates in science programs at colleges and universities in Asia; approximately 10 places                                                                                                                                                                                                                     | 180,000 yen, with travel costs, accommodation and participation fees for official program events                                                                                   | June 4 to August 5, 2027; applications close at 15:00 on February 1, 2027                                           |
| [RISE Germany](https://www.daad.de/rise/en/rise-germany/find-an-internship/what-applicants-need-to-know/), DAAD                                            | Undergraduates majoring in biology, chemistry, computer science, physics, earth sciences or engineering at universities in the United States, Canada, the United Kingdom or Ireland, with two years of a degree completed by the placement; international students there must have studied more than 12 months by the deadline | 992 euros a month for United States, British and Irish students; 7,000 Canadian dollars through Mitacs for Canadian students; health insurance and an international travel stipend | Applications October 15 to November 30, 2026, letters of recommendation by December 15, 2026; start between May 15 and July 15, 2027, ten weeks to 90 days |
{: .data}

## Research in a graduate application

Each graduate program sets its own required documents and weighting, so one project appears in four or five places in an application, and each place is read for something different.

| Where the project appears      | What it carries                                                                      | What the reader checks                                       |
|--------------------------------|--------------------------------------------------------------------------------------|--------------------------------------------------------------|
| Academic statement of purpose  | The question, the method, the result and the applicant's own role                     | Whether the stated interests come out of work already done    |
| Letters from supervisors       | An account of the applicant's part written by someone who watched it                  | Which tasks and judgments were the applicant's own            |
| CV or list of outputs          | Datasets, code releases, preprints, papers and talks, with their identifiers          | Whether each item is named for what it is                     |
| Writing sample, in some fields | A full piece of the applicant's own prose                                             | Command of the method and of the literature                   |
| Interview                      | The method defended under questioning                                                 | Whether the applicant can say why each choice was made        |
{: .data}

[Cornell](https://gradschool.cornell.edu/admissions/prepare/statements-of-purpose/) requires an academic statement of purpose from every applicant and calls it one of the most important pieces of the application, because it gives reviewers an understanding of the applicant's academic background and interests. [Northwestern](https://www.northwestern.edu/tgs/success/thoughtful-recruitment/navigating-northwestern/building-your-application.html) asks that the statement convince the admissions committee that the applicant's achievements show promise for success in graduate study.

The [MIT Communication Lab](https://mitcommlab.mit.edu/eecs/commkit/graduate-school-statement-of-purpose/) describes the statement as read by a graduate committee, a handful of faculty from the program. It asks for the applicant's research story, notes that section titles such as Research Interests and Prior Experience help that reader, and warns against openings of the "ever since my childhood" kind. A [Caltech guide](https://sfp.caltech.edu/documents/20201/SOP_Packet_fillable_FUTURE.pdf) sets out a thought exercise in which the reader is a faculty member on the graduate admissions committee, busy with research, teaching and other committee work, with 100 application packets to read that week.

A DOI resolves to a record that states the item's type: dataset, preprint or journal article. The Zenodo record of the atlas is labeled Dataset. A paper counts as published once a journal has accepted it after peer review.

## Funding mechanisms

Funded graduate study abroad is paid for in three ways: a package attached to an admission, a scholarship paid to a student, or a salary paid to an employee.

| Mechanism                                                                                                                      | What it pays                                                                                                                  | Term                                                                                                              |
|------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------|
| A United States PhD admission with a funding package                                                                               | Tuition, a 12-month stipend and health insurance                                                                                  | Five years at [Duke](https://gradschool.duke.edu/financial-support/phd-financial-support/) and [Brown](https://graduateschool.brown.edu/financing-support/phd-funding), six years for Brown's humanities and social sciences |
| An [Erasmus Mundus Joint Masters](https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/erasmus-mundus) scholarship | 1,400 euros a month; the consortium may charge a scholarship holder no tuition and no other mandatory costs                       | The length of the program: 12, 18 or 24 months                                                                    |
| A PhD post in the Netherlands or Germany                                                                                           | A monthly salary under an employment contract                                                                                     | One year, extended by three after a positive assessment, in the Amsterdam vacancy; to September 30, 2029 in the Göttingen posts |
{: .data}

United States packages are quoted per year and per program. The [Public Health Sciences PhD at Washington University](https://publichealth.washu.edu/resources/phs-phd-program-student-funding-model/) sets a minimum stipend of 37,853 dollars for 2026-2027 and lists full tuition, employee benefits, professional development funds and a 12-month stipend for five years. Where a faculty member does not have the expected funds, the school provides bridge funding so that the student receives the guaranteed stipend. [Duke](https://gradschool.duke.edu/financial-support/phd-financial-support/) pays a 12-month stipend during the first five years and the full medical and dental premiums during the first six.

Dutch and German universities employ doctoral candidates. A 2026 vacancy at the [University of Amsterdam](https://werkenbij.uva.nl/en/vacancies/phd-researcher-in-eu-company-law-and-eu-competition-law-netherlands-14757) quoted 3,059 euros gross a month at the start, rising to 3,881 in year four for a 38-hour week, with the 8 percent holiday allowance and the 8.3 percent year-end allowance listed on top. German posts are advertised as a share of pay grade E13 on the TV-L public service scale: two doctoral positions advertised at [Göttingen](https://uni-goettingen.de/de/700894.html) in 2025 pay 75 percent of a full position, on contracts limited to September 30, 2029.

The [Erasmus+ programme guide](https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/erasmus-mundus) adds rules that apply whatever the applicant's academic record. No more than 10 percent of the scholarships awarded during one project may go to candidates of the same nationality. A student who has already obtained an Erasmus Mundus Joint Masters scholarship cannot apply for a second one. Every enrolled student studies in two countries, at least one of them an EU member state or a third country associated to the programme, and both different from the country of residence at enrollment.

## Rules for international applicants

Graduate schools in the United States treat a three-year bachelor's degree in different ways, and each publishes its rule on its international admissions page.

| Graduate school                                                                                                            | How a three-year bachelor's degree is treated                                                                                                                                                                                             |
|------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [Yale](https://gsas.yale.edu/admissions/phdmasters-application-process/guidance-international-students)                        | Where a country grants a bachelor's-equivalent degree in three years, completing it meets the application requirement                                                                                                                           |
| [Fordham](https://www.fordham.edu/graduate-school-of-arts-and-sciences/admissions/international-students/)                     | A three-year bachelor's degree from a member institution within the Bologna Process is eligible; a degree from outside it needs an official course-by-course evaluation from a NACES or AICE member                                             |
| [University at Buffalo](https://www.buffalo.edu/grad/explore/admissions/requirements.html)                                     | Some three-year degrees are recognized and some are not; all three-year degrees from accredited Indian institutions are accepted                                                                                                                |
| [Rochester](https://rochester.edu/college/gradstudies/admissions/international-students/application.html)                      | A WES evaluation must state that the degree is equivalent to a United States four-year bachelor's degree                                                                                                                                        |
| [UMass Amherst](https://www.umass.edu/graduate/apply/international-applicants)                                                 | Three-year Indian bachelor of arts, science and commerce degrees and other three-year Asian degrees are not considered equivalent; a three-year degree with a year of full-time master's coursework may be sufficient if a NACES member evaluation finds it equivalent |
{: .data}

Three of the five schools require an evaluation from an outside credential agency for some or all three-year degrees: WES at Rochester, a NACES member at UMass Amherst, and a NACES or AICE member at Fordham for degrees from outside the Bologna Process.

Application fees and their waivers are set at two levels, the graduate school and the program. [Yale](https://gsas.yale.edu/admissions/phdmasters-application-process/guidance-international-students) states that international students are eligible to request a fee waiver. At the University of Iowa, Graduate College policy makes international students [ineligible for admission fee waivers](https://immuno.grad.uiowa.edu/admissions/international-applicants), and the Interdisciplinary Graduate Program in Immunology reimburses application fees, international fees included, for applicants invited to and completing an official admissions interview, while the [Molecular Medicine program](https://mmed.medicine.uiowa.edu/admissions/requirements/international-applicants) states that it cannot reimburse them. [NYU Wagner](https://wagner.nyu.edu/admissions/degree-checklist/international) grants a fee waiver to applicants who must submit an international transcript evaluation, applied once the application is submitted and the evaluation received, with no refund of a fee paid before then; its PhD applicants do not submit that evaluation when they apply. [LSU](https://www.lsu.edu/graduateschool/admissions/international_admissions_guide.pdf) charges a non-refundable 50 dollars to United States citizens and permanent residents and 70 dollars to all other applicants.

English test waivers depend on where the degree was earned and, at some schools, on the applicant's country. The [University of Iowa](https://mmed.medicine.uiowa.edu/admissions/requirements/international-applicants) grants an automatic waiver to anyone who has completed a bachelor's degree or higher at an accredited university in the United States or in any country listed by the Graduate College. [LSU](https://www.lsu.edu/graduateschool/admissions/international_admissions_guide.pdf) exempts applicants from a country where English is the only official language, and applicants holding a bachelor's degree from a United States institution or from such a country.

## Warning signs

- **A journal that accepts almost every submission.** The [ICMJE recommendations](https://www.icmje.org/icmje-recommendations.pdf) describe predatory and pseudo-journals as entities that accept and publish almost all submissions and charge article processing fees, often informing authors about the fee after acceptance, and that often claim to perform peer review and do not.

- **A journal named like an established title.** The same section records that these entities may use names similar to well-established journals, may state that they are members of the ICMJE when they are not, and may claim to follow the recommendations of the ICMJE, COPE and WAME.

- **A name added to a paper as a courtesy.** The [ICMJE authorship criteria](https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html) require everyone designated as an author to meet all four. Acquisition of funding and general supervision of a research group do not qualify a contributor on their own, and a contributor who meets fewer than four is acknowledged with the contribution specified.

- **A repository deposit or a preprint described as published.** Neither has been peer reviewed, and the record shows the item's type and date to anyone who opens the DOI.

The four criteria, in the ICMJE's wording:

1. Substantial contributions to the conception or design of the work, or the acquisition, analysis or interpretation of data for the work.
2. Drafting the work or reviewing it critically for important intellectual content.
3. Final approval of the version to be published.
4. Agreement to be accountable for all aspects of the work in ensuring that questions related to the accuracy or integrity of any part of the work are appropriately investigated and resolved.

The fourth criterion depends on raw records. An author who no longer has the data behind a figure cannot resolve a question about it.

The ICMJE makes authors responsible for evaluating the integrity, history, practices and reputation of the journals they submit manuscripts to, and advises them to avoid citing articles in predatory or pseudo-journals.

## Timeline by year of study

![Timeline of a research record across a bachelor's degree: reading in year 1, a first supervised project in year 2, a funded summer program or an open-data release in year 3, and graduate applications in the final year](/assets/blog/research-timeline-by-year.png)

RISE Germany takes applications from October 15 to November 30, and the Kyoto University site of Amgen Scholars closes on February 1, so a place for the summer after the second year is applied for during the second year. The electrical and computer engineering PhD at Duke asks applicants to [apply before the first Monday in December](https://ece.duke.edu/admissions/phd/) of the final year. The statement of purpose and the letters written that fall describe the output, so the output has to exist by then.

## Resources

| Resource                                                                                                                              | What it holds                                                                                                                             |
|-------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| [EURAXESS Jobs](https://euraxess.ec.europa.eu/jobs)                                                                                         | Research jobs, funding and hosting offers from more than 43 countries and other regions, part of the European Commission's Choose Europe for Science initiative |
| [Erasmus+ programme guide, Erasmus Mundus section](https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/erasmus-mundus)     | The monthly scholarship rate, the two-country mobility rule and the 10 percent nationality cap                                                   |
| [ICMJE recommendations](https://www.icmje.org/icmje-recommendations.pdf)                                                                    | The authorship criteria and the description of predatory and pseudo-journals                                                                     |
| [Zenodo](https://zenodo.org)                                                                                                                | Datasets and code deposited with a DOI                                                                                                           |
| [CRyPTIC Consortium Dataset v3.4.0](https://doi.org/10.5281/zenodo.15680920)                                                                | Sequenced *Mycobacterium tuberculosis* isolates with measured MICs, CC BY 4.0                                                                    |
{: .data}

## Sources

- [Bedaquiline and Clofazimine Resistance in Tuberculosis](/research/tb-drug-resistance/), and the [MIC effect tables on Zenodo, version 1.0.0](https://zenodo.org/records/23194535)

- [bdq-cfz-mic-atlas repository, GitHub](https://github.com/aminabaktiyarova/bdq-cfz-mic-atlas)

- [The CRyPTIC Consortium Dataset v3.4.0, Zenodo](https://doi.org/10.5281/zenodo.15680920)

- [A data compendium of 12,289 Mycobacterium tuberculosis isolates, PLOS Biology, 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9363010/)

- [Amgen Foundation renews commitment to the Amgen Scholars Program, Amgen](https://www.amgen.com/stories/2025/11/amgen-foundation-renews-commitment-to-signature-amgen-scholars-program)

- [Amgen Scholars, Johns Hopkins University](https://krieger.jhu.edu/ursca/visitor-programs/amgen-scholars-program) and [Harvard University](https://uraf.harvard.edu/amgen-scholars)

- [2027 Kyoto University Amgen Scholars Program](https://www.kyoto-u.ac.jp/en/news/2026-11-02)

- [RISE Germany, what applicants need to know, DAAD](https://www.daad.de/rise/en/rise-germany/find-an-internship/what-applicants-need-to-know/) and the [RISE Germany 2027 information sheet](https://www.daad.de/rise/files/2026/10/RG-2027_Infosheet-for-students.pdf)

- [Erasmus+ programme guide, Erasmus Mundus](https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/erasmus-mundus)

- [Public Health Sciences PhD funding model, Washington University](https://publichealth.washu.edu/resources/phs-phd-program-student-funding-model/)

- [PhD financial support, Duke University Graduate School](https://gradschool.duke.edu/financial-support/phd-financial-support/) and [PhD admissions, Duke Electrical and Computer Engineering](https://ece.duke.edu/admissions/phd/)

- [PhD funding, Brown University Graduate School](https://graduateschool.brown.edu/financing-support/phd-funding)

- [PhD researcher vacancy, University of Amsterdam](https://werkenbij.uva.nl/en/vacancies/phd-researcher-in-eu-company-law-and-eu-competition-law-netherlands-14757) and [PhD positions, University of Göttingen](https://uni-goettingen.de/de/700894.html)

- [Guidance for international students, Yale Graduate School](https://gsas.yale.edu/admissions/phdmasters-application-process/guidance-international-students)

- [International students, Fordham Graduate School of Arts and Sciences](https://www.fordham.edu/graduate-school-of-arts-and-sciences/admissions/international-students/)

- [General admission requirements, University at Buffalo](https://www.buffalo.edu/grad/explore/admissions/requirements.html)

- [International students, University of Rochester](https://rochester.edu/college/gradstudies/admissions/international-students/application.html)

- [International applicants, UMass Amherst](https://www.umass.edu/graduate/apply/international-applicants)

- [International applicants, Interdisciplinary Graduate Program in Immunology, University of Iowa](https://immuno.grad.uiowa.edu/admissions/international-applicants) and [Molecular Medicine, University of Iowa](https://mmed.medicine.uiowa.edu/admissions/requirements/international-applicants)

- [International applicants, NYU Wagner](https://wagner.nyu.edu/admissions/degree-checklist/international)

- [International admissions guide, Louisiana State University](https://www.lsu.edu/graduateschool/admissions/international_admissions_guide.pdf)

- [Academic statements of purpose, Cornell Graduate School](https://gradschool.cornell.edu/admissions/prepare/statements-of-purpose/)

- [Building your application, Northwestern Graduate School](https://www.northwestern.edu/tgs/success/thoughtful-recruitment/navigating-northwestern/building-your-application.html)

- [Graduate school statement of purpose, MIT Communication Lab](https://mitcommlab.mit.edu/eecs/commkit/graduate-school-statement-of-purpose/)

- [Statement of purpose packet, Caltech](https://sfp.caltech.edu/documents/20201/SOP_Packet_fillable_FUTURE.pdf)

- [Defining the role of authors and contributors, ICMJE](https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html)

- [ICMJE recommendations](https://www.icmje.org/icmje-recommendations.pdf)

- [Jobs and opportunities, EURAXESS](https://euraxess.ec.europa.eu/jobs)
