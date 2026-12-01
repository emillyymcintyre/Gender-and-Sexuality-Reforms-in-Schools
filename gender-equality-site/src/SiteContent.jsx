import React from 'react'

const sources = {
  gsa: ['Poteat et al. (2025), study of advocacy, school policies, and self-worth among GSA members', 'https://doi.org/10.1037/dev0002024'],
  sexEd: ['Social Science Research Council, How Religion Made Modern Sex Ed', 'https://tif.ssrc.org/2020/08/21/how-religion-made-modern-sex-ed/'],
  policies: ['Movement Advancement Project, Safe School Laws', 'https://mapresearch.org/equality-map/safe-school-laws/'],
  billard: ['Fourth Circuit, Billard v. Charlotte Catholic High School (2024)', 'https://law.justia.com/cases/federal/appellate-courts/ca4/22-1440/22-1440-2024-05-08.html'],
  lavy: ['Lavy and Sand, teacher bias and advanced course choices', 'https://www.nber.org/papers/w20909'],
  terrier: ['Terrier (2020), teacher bias and student achievement', 'https://doi.org/10.1016/j.econedurev.2020.101981'],
  books: ['Casey, Novick, and Lourenco (2021), gender representation in children’s books', 'https://doi.org/10.1371/journal.pone.0260566'],
  bans: ['PEN America, Cover to Cover', 'https://pen.org/report/cover-to-cover/'],
  dress: ['U.S. Government Accountability Office, K–12 dress codes', 'https://www.gao.gov/assets/d23105348.pdf'],
  sports: ['U.S. Government Accountability Office, public high school sports participation', 'https://www.gao.gov/assets/gao-17-754r.pdf'],
  bothell: ['U.S. Department of Education, Bothell High School athletics investigation', 'https://www.ed.gov/sites/ed/files/about/offices/list/ocr/docs/investigations/mor/e/10221018-a.pdf'],
  seed: ['National SEED Project, How SEED Seminars Work', 'https://nationalseedproject.org/how-seed-works/seminars'],
  fairport: ['Fairport SEED case study, Practices (Fall 2018)', 'https://saanys.org/wp-content/uploads/2014/09/fall2018.pdf#page=47'],
}

function SourceLinks({ names }) {
  return (
    <ul>
      {names.map((name) => {
        const [label, url] = sources[name]
        return <li key={name}><a href={url}>{label}</a></li>
      })}
    </ul>
  )
}

export default function SiteContent() {
  return (
    <main id="intro">
      <h2>Who gets to feel included at school?</h2>
      <p>
        Teachers shape who gets heard in class. Coaches and teammates shape who feels
        welcome in sports. School leaders decide what rules are enforced and what
        resources students can access. Together, these decisions affect whether
        students feel like they belong.
      </p>
      <dl>
        <dt><strong>Gender identity</strong></dt>
        <dd>A person’s own sense of their gender.</dd>
        <dt><strong>Sexual orientation</strong></dt>
        <dd>A person’s pattern of romantic or sexual attraction, if any.</dd>
        <dt><strong>Equity</strong></dt>
        <dd>Addressing barriers so students have a fair chance to participate and learn.</dd>
      </dl>

      <section id="issues">
        <h2>Where inequality shows up</h2>

        <article>
          <h3>Sexual orientation and school climate</h3>
          <p>
            How a school responds to anti-LGBTQ+ comments can shape whether students
            feel comfortable asking for help. What gets taught matters too. A
            lesson about relationships can include examples involving LGBTQ+ people,
            and school policies can give students a clear way to report harassment.
            The history of sex education shows how religious ideas helped shape
            what schools taught about sexuality.
          </p>
          <p>
            School climate also affects staff. Lonnie Billard, a teacher at Charlotte
            Catholic High School, was dismissed after announcing plans to marry his
            same-sex partner. In 2024, a federal appeals court ruled in the school’s
            favor under the ministerial exception, which applies to certain roles
            at religious institutions.
          </p>
          <SourceLinks names={['sexEd', 'policies', 'billard']} />
        </article>

        <article>
          <h3>Gender bias in the classroom</h3>
          <p>
            Small classroom decisions add up. Who gets called on? Who gets time to
            finish an answer? Who receives detailed feedback or encouragement to
            try a harder class? The research discussed in our presentation describes
            boys receiving more attention in some classrooms. A study by Lavy and
            Sand linked teacher bias to girls being less likely to take advanced
            math and science courses. It also describes settings
            where boys received lower teacher-assigned grades relative to their
            performance on blindly graded assessments. The pattern can vary with
            the decision teachers are making.
          </p>
          <p>Discussed in the slides with reference to Sadker and Sadker, AAUW (1992), Lavy and Sand, and Camille Terrier.</p>
          <SourceLinks names={['lavy', 'terrier']} />
        </article>

        <article>
          <h3>Representation in books and lessons</h3>
          <p>
            In a study of 3,280 children’s books published between 1960 and 2020,
            male protagonists were overrepresented. Other research in our slides
            examines how books associate men with math and women with language and
            the arts, and how textbooks depict women in stereotyped roles.
          </p>
      <p>
            Access matters as much as what gets published. PEN America found that
            about one quarter of the unique titles it documented as banned during
            the 2023–24 school year included LGBTQ+ people or characters.
            Emily Style’s idea of <em>windows and mirrors</em> gives teachers a way
            to review their classroom materials. A mirror reflects a student’s
            experiences. A window helps them understand someone else’s.
          </p>
          <SourceLinks names={['books', 'bans']} />
        </article>

        <article>
          <h3>Dress codes and lost class time</h3>
          <p>
            The GAO estimated that about 90% of public school districts’ dress codes
            restricted at least one item typically worn by girls, compared with
            about 69% for items typically worn by boys. About 44% outlined ways to
            remove students from class without recording a suspension. A student
            sent out to change can lose instruction without that time appearing
            in suspension data.
          </p>
          <p>
            Harper Keenan’s idea of <em>unscripting</em> gives us a question to ask
            about those rules. What expectations about gender do schools teach
            when they decide which clothes are acceptable?
          </p>
          <SourceLinks names={['dress']} />
        </article>

        <article>
          <h3>Athletics and extracurriculars</h3>
          <p>
            In 2013–14, at U.S. public high schools that offered sports, the GAO
            counted 34 sports participations per 100 enrolled girls and 43 per
            100 enrolled boys. Students who played multiple sports could be counted
            more than once.
          </p>
          <p>
            Access also depends on what teams get. At Bothell High School in
            Washington, federal investigators found lights at the boys’ baseball
            competition field and none at the girls’ softball field. Coaches also
            shape who feels welcome by setting expectations for how teammates
            speak to each other and responding when someone is excluded.
          </p>
          <SourceLinks names={['sports', 'bothell']} />
        </article>
      </section>

      <section id="changes">
        <h2>What schools can change</h2>

        <article>
          <h3>Support student-led groups</h3>
          <p>
            Gender and Sexuality Alliances (GSAs) give students a place to connect
            and organize around issues that affect them. A 2025 study found that
            LGBTQ+ advocacy and inclusive school policies were associated with
            self-worth among young people in GSAs over the school year.
          </p>
          <p>
            Schools can provide an adviser, a regular meeting space, and a way
            for students to bring ideas to school leaders. At the college level,
            the slides describe a student-led example called Sport Helps Everyone
            Make Allies. The group gave students in a university sport management
            program space to discuss exclusion in sports and advocate for change.
          </p>
          <SourceLinks names={['gsa']} />
        </article>

        <article>
          <h3>Give staff time to examine school practices</h3>
          <p>
            The National SEED Project (Seeking Educational Equity and Diversity)
            trains educators to lead recurring seminars with colleagues. Staff
            share experiences and ask how assumptions about gender, race, and power
            show up in curriculum and policies. A group could use that time to
            review dress-code enforcement or examine how teams are assigned equipment
            and practice space.
          </p>
          <p>
            In Fairport, New York, three trained educators led a seminar with 13
            teachers in 2015–16. By 2018–19, the district opened seminars to
            paraprofessionals and office staff. Teachers pushed for the program,
            and district leaders helped it expand.
          </p>
          <p>
            Regular meetings give staff time to revisit problems and learn from
            colleagues. They also require time, resources, and participation.
            Fairport’s account documents wider staff participation, while changes
            in student experiences, class removals, and athletic access still
            needed evaluation.
          </p>
          <SourceLinks names={['seed', 'fairport']} />
        </article>
      </section>

      <section id="progress">
        <h2>How to tell if it’s working</h2>
        <p>Compare what students experience before and after a school changes a policy or practice.</p>
        <ul>
          <li><strong>Belonging.</strong> Ask students whether they feel supported, know how to report harassment, and feel welcome joining a team or club.</li>
          <li><strong>Class time.</strong> Count informal dress-code removals as well as suspensions, and look for patterns by gender and race.</li>
          <li><strong>Athletics.</strong> Compare teams’ equipment, facilities, and practice schedules.</li>
          <li><strong>Classroom opportunities.</strong> Review who is encouraged to take advanced classes and whose experiences appear in assigned materials.</li>
        </ul>
      </section>

      <section id="sources">
        <h2>Sources</h2>
        <p>Gender and Sexuality, a class presentation by Brooklyn, Daniel, Emily, and Vedika. Created using React and Javascript XML</p>
        <SourceLinks names={Object.keys(sources)} />

      </section>
    </main>
  )
}
