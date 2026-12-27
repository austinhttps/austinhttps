---
title: "CampusCompass AI - AI for Community Impact Challenge"
authors: ["Austin Mirando", "Tarek Mohamed", "Kashish Ramnani", "Brianna Camacho", "Tyerice Armwood"]
date: "2026-11-15"
summary: "An AI-assisted planning and pedagogical coach that turns disparate course syllabi and volatile shift schedules into workable weekly execution routines for community college students."
tags: [tags: [WakeTech, CampusCompassAI, ResponsibleAI, StudentProjects, ThreadedAI, Artificial Intelligence, AI, Community]]
---

# 1 The Community Problem or Opportunity
The problem we aim to solve is the difficulty of turning deadlines across several courses into a realistic weekly plan and keeping that plan current when work or family commitments change. Our initial audience is working with community college students who already know which courses they are taking but need help deciding what to do this week and when to do it.

CampusCompass AI will help students verify syllabus deadlines, schedule manageable work sessions, and adjust their plans. The pilot would focus only on this planning cycle. Wake Tech is the proposed setting; a sponsoring Care Team and eligibility under the challenge community-partner requirement still need confirmation.

# 2 Research, Data, or Evidence Supporting the Need 

**Competing demands.** AACC’s Fast Facts 2025 reports that 66% of credit students attended part time in fall 2023. Its employment figures, based on 2019–2020 data, show that 43% of full-time students and 59% of part-time students worked full time [1]. This supports designing actual availability. These national figures do not establish how many Wake Tech students miss deadlines.

**Planning alone is not enough.** An experiment involving more than 9,000 students at three institutions, including a large Canadian university and an online university, tested a weekly scheduling module with study reminders or coaching by text. It found no improvement in credits, grades, or retention despite substantial engagement [2]. This evidence makes follow-through and student outcomes central to our evaluation; generating plans or attracting repeat use would not prove value.

**Existing local support.** Wake Tech organizes advising and support through care teams in the career field. The Education Care Team, for example, lists academic advising, a student success coach, and an AI agent called Edai [3]. Our proposed contribution is a connected weekly planning workflow. We have not yet established whether existing tools already provide it or whether students would find it easier to use.

**Stakeholder input and remaining discovery.** The mentors’ written feedback narrowed our scope to syllabus verification and scheduling and challenged us to measure independent planning. This is design feedback, not student validation. Before configuration, we would interview 5–8 students and 2–3 staff members and observe how students currently organize a week. Findings would determine whether this workflow fills a real gap.

 
# 3 The Proposed AI-Enabled Solution

We propose a workflow configured on a college-approved platform, subject to capability testing. The student experience would follow one repeatable planning cycle:

**1. Provide course information and availability.** Students supply permitted syllabi or schedule excerpts, study availability, and fixed commitments. They can describe busy periods without explaining personal circumstances.

**2. Verify the dates.** AI extracts each assignment name and deadline and displays the supporting passage and document location beside it. The student checks the current course schedule and confirms or corrects each item. Missing, ambiguous, or conflicting dates stay unscheduled until resolved with the instructor; the tool does not guess.

**3. Build a workable week.** Using confirmed dates, AI suggests preparation steps and estimated work sessions across courses. Students adjust effort estimates and approve the plan. The schedule must fit available hours, preserve a buffer, and flag work that cannot fit. It never changes an instructor’s deadline.

**4. Check progress.** A brief weekly check-in asks what was completed, what remains, and whether availability or course dates changed. Students choose whether to use reminders and can reduce them as their planning skills improve.

**5. Adjust and learn the routine.** The tool proposes changes to unfinished work, explains the scheduling choices, and asks students to review them. It encourages students to try their own weekly plan and seek human help when workload or unclear requirements cannot be resolved.

**Why AI fits.** AI can interpret differently formatted syllabi, suggest task breakdowns, and adapt a draft plan to a student’s changing circumstances. Fixed scheduling rules should enforce confirmed dates, available hours, and reminder settings. AI suggestions remain visible and editable. The pilot does not explain course concepts, provide test assistance, complete assignments, select courses, or offe0r career guidance.

**Added value to test.** The intended benefit is less work moving from course information to a verified plan and then updating it. Discovery would compare this experience with students’ existing calendars, college tools, AI assistants, and coaching. If an existing workflow meets the need, the team will improve its setup or use instead of duplicating it. Compared with the general study-time scheduling tested in the study cited in Section 2 [2], CampusCompass AI would plan around each student’s verified course deadlines and revise the plan weekly as availability changes. Whether this improves follow-through is untested.

**Fit with existing tools.** Wake Tech’s care teams already offer AI agents such as Edai [3]. Public descriptions of the college agents focus on answering questions and on outreach such as application reminders [4]; we found no description of an agent that reads course syllabi or maintains a weekly study plan. If discovery confirms this gap, CampusCompass AI would ideally add the planning cycle to an existing care-team agent rather than introduce a separate tool.

# 4 Who Will Benefit from the Solution

The pilot would recruit 15–25 volunteers through one confirmed sponsoring Care Team, prioritizing working students and including first-semester students and returning adults. Adjustable steps and reminders would be available without requiring a diagnosis. Advisors and success coaches could benefit from students arriving with a current plan and specific questions; staff savings remain a hypothesis.

# 5 Expected Community Impact

The intended outcomes are fewer missed assignments, more realistic use of available study time, and stronger independent planning. For example, a student whose work shift changes could move preparation sessions, see what no longer fits, and ask for help before a deadline passes. This is an illustrative scenario. The short pilot would test feasibility and usefulness, without claiming effects on graduation or employment.

# 6 How the Solution Could Realistically Be Implemented

The proposed pilot is a configured workflow on an existing college-approved platform, rather than a new standalone application. Public information indicates that Wake Tech’s AI agents, including those supporting the care-team advising model, run on Element451’s Bolt agent platform [4]. Those sources describe knowledge-based answers, phone access, and outreach sequences, but not file uploads, saved plans for each student, or coursework reminders. No platform has been selected or verified; the capability gate below would confirm these functions and licensing with the college before any configuration.

| Stage | Work and Decision |
| -------- | -------- |
| Discovery before configuration    | Interview 5–8 students and 2–3 staff; review permitted example syllabi; compare existing planning workflows. Confirm sponsor, partner eligibility, and a gap worth addressing.     |
| Capability and approval gate    | With synthetic course data, text file uploads and source display, saved plans reopened across sessions and a documented semester-long retention setting; opt-in reminders; correction, export, access, and deletion controls. Confirm licensing and costs with the platform administrator.     |
| Configuration and testing    | Configure the narrow workflow and test missing dates, conflicting schedules, changed deadlines, and overloaded weeks. Obtain the sponsor’s approval of reliability, privacy, accessibility, staffing, and budget before recruitment.     |
| Pilot and review    | Run a six- to eight-week pilot with 15–25 volunteers, then review student outcomes, reliability, independence, and total cost. Dates depend on approvals and course schedules.     |

If required capabilities or sponsorship are unavailable, the team would stop mockups and synthetic data testing. A different implementation route would require a revised feasibility review before any student pilot.

**Ownership and resources.** The college's sponsor would own operations and pause decisions; the student team would configure and test the workflow with platform support. Budget assumptions include 2–3 hours of staff review per week, or 12–24 hours across the pilot, plus separately estimated setup and technical support. These are estimates, not commitments. The budget would include staff time, licensing, storage, and AI usage, with a spending limit agreed before launching.

# 7 Key Risks, Ethical Considerations, or Limitations

**Wrong or outdated dates.** Keep the original source visible, require confirmation before scheduling, and recheck dates during weekly reviews. Staff would independently audit extraction results and corrections. A critical error, such as an incorrect deadline reaching a plan or unauthorized data exposure, would pause the affected function, or the whole pilot if systemic, until corrected and retested.

**Unrealistic plans and overreliance.** Treat work estimates as editable suggestions, flag overload, and explain how to plan independently. Unclear course requirements go to the instructor; broader workload concerns go to the appropriate college support staff.

**Privacy and accessibility.** Use only permitted materials and minimum necessary information, with no direct student-record integration. College review must establish consent, access, retention, deletion, and provider terms. Test mobile and keyboard access, readable source verification, and a usable exported plan; provide a human route for students who cannot use the workflow.

**Limits to the pilot.** Volunteers may differ from other students, and self-reports may be incomplete. Planning support cannot resolve insufficient time, financial pressure, or other structural barriers. Students must retain access to existing support.

# 8 How Success Could Be Measured

Success means students follow workable plans, submit coursework on time, and become better able to plan independently. A six- to eight-week pilot would use a two-week pre-pilot baseline, brief weekly check-ins, and an end survey. Assignment records would be checked only with appropriate permission; otherwise, results would be labeled self-reported. Staff would audit two course documents per week (all if fewer), comparing every source deadline with the full extraction output. They would rotate across courses and investigate all reported serious errors.

| Area | Quantitative measures | Qualitative evidence |
| -------- | -------- | -------- |
| Deadline reliability    | Correct, missed, incorrect, and invented deadlines before student review; corrections and time to resolve errors.     | Was comparing each date with its source quick and clear?     |
| Following the plan    | Completed work sessions out of sessions agreed at the start of each week; median weekly planning time. Log revisions separately.     | Did the plan fit work and family commitments? Why did tasks slip?     |
| On-time coursework    | Assignments submitted on time out of assignments due, by student, comparing baseline and pilot weeks.     | What helped students stay on track, and what barriers remained?     |
| Independent planning    | At baseline and end, students draft a week’s plan before AI help. Award one point each for verified dates, fit to available hours, and workable preparation steps: 0–3 total.     | Can students explain their choices and adjust a plan themselves?     |
| Use and reach    | Invited, enrolled, active, and survey respondents; voluntary student-group information and usage trends.     | Why did use increase or decline? Was less use linked to independence, friction, or disengagement?     |
| Staff effort and cost    | Setup and weekly review hours; total pilot cost and cost per enrolled student.     | Was the support workload manageable and worth the student benefit?     |

**Proposed decision criteria.** Agree thresholds with the sponsor before recruitment. Initial benchmarks are at least 95% extraction precision and recall; no unresolved critical error; and 75% of end-survey respondents rating usefulness 4 or 5 out of 5. Precision is correct deadlines divided by all extracted deadlines; recall is correct deadlines divided by all source deadlines in audited documents. Student confirmation is tracked separately.

For student outcomes, the proposed benchmark is that at least 60% of participants with paired data improve their on-time submission rate by 10 percentage points or maintain a rate of at least 90% if already at that level. Independent planning scores and planning time would be reported alongside this result. These are tentative pilot benchmarks, not predicted effects.

Report counts and denominators, missing data, and individual changes. Declining use can indicate success when students maintain outcomes and plan independently; declining use with worse outcomes requires investigation. Expand only if reliability, student benefit, and agreed cost limits are met with sufficiently complete evidence. Otherwise, revise and retest. Changing workloads and a small volunteer sample to prevent causal claims; a later comparison study would be needed to establish effectiveness.
 
# References
Numbered citations identify the sources used in the proposal. National evidence informs the design but does not establish local demand or CampusCompass AI’s effectiveness. Web sources checked November 15, 2026.

**[1]** American Association of Community Colleges. (2025). Fast facts 2025. Attendance figures refer to fall 2023; employment figures use 2019–2020 data.
[https://www.aacc.nche.edu/wp-content/uploads/2025/02/AACC2025_Fact_Sheet.pdf](https://www.aacc.nche.edu/wp-content/uploads/2025/02/AACC2025_Fact_Sheet.pdf)

**[2]** Oreopoulos, P., Patterson, R. W., Petronijevic, U., & Pope, N. G. (2018, revised April 2019). When studying and nudging, don’t go as planned: Unsuccessful attempts to help traditional and online college students. NBER Working Paper No. 25036.
[https://doi.org/10.3386/w25036](https://doi.org/10.3386/w25036)

**[3]** Wake Technical Community College. (n.d.). Education Care Team. The page lists advising and coaching support and the Education AI Agent, Edai. This is evidence of existing services, not confirmation of platform capabilities or partnerships.
[https://www.waketech.edu/student-services/advising/education](https://www.waketech.edu/student-services/advising/education)

**[4]** Element451. (2026, updated October 1). 20 new teammates, zero new budget: How Wake Tech scaled AI agents across an entire institution [Vendor blog]. A vendor source it describes Wake Tech’s agents but does not name Edai or confirm the features this proposal requires.
[https://element451.com/blog/20-new-teammates-zero-new-budget](https://element451.com/blog/20-new-teammates-zero-new-budget)

**Stakeholder input.** Team 6 Mentor Feedback – Written Proposal, supplied to the team. Comments informed about the narrower scope, the need to confirm platform capabilities, and the distinction between repeated use and independent planning. No completed student interviews or pilot results are represented in this proposal
