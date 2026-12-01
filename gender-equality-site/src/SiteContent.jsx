import React from 'react'
import pictureBookLeads from './assets/picture-book-leads.png'
import athleticsPhoto from './assets/baseball-and-softball-field.jpg'
import safeSchoolMap from './assets/gender-discrimination-map.png'

const sources = {
  gsa: ['Poteat et al. (2025), study of advocacy, school policies, and self-worth among GSA members', 'https://doi.org/10.1037/dev0002024'],
  policies: ['Movement Advancement Project, Safe School Laws', 'https://mapresearch.org/equality-map/safe-school-laws/'],
  lavy: ['Lavy and Sand, teacher bias and advanced course choices', 'https://www.nber.org/papers/w20909'],
  terrier: ['Terrier (2020), teacher bias and student achievement', 'https://doi.org/10.1016/j.econedurev.2020.101981'],
  books: ['Casey, Novick, and Lourenco (2021), gender representation in children’s books', 'https://doi.org/10.1371/journal.pone.0260566'],
  dress: ['U.S. Government Accountability Office, K–12 dress codes', 'https://www.gao.gov/assets/d23105348.pdf'],
  bothell: ['U.S. Department of Education, Bothell High School athletics investigation', 'https://www.ed.gov/sites/ed/files/about/offices/list/ocr/docs/investigations/mor/e/10221018-a.pdf'],
  coaches: ['Scheadler, Anderson-Butcher, and Bates (2025), college coaches and advocacy', 'https://doi.org/10.1037/dhe0000559'],
  studentClub: ['Murphy et al. (2024), a student-led equity and inclusion club in sports', 'https://doi.org/10.1123/smej.2022-0059'],
  keenan: ['Keenan (2017), Unscripting Curriculum', 'https://doi.org/10.17763/1943-5045-87.4.538'],
  seedHistory: ['Wellesley Centers for Women, National SEED Project', 'https://www.wcwonline.org/Active-Projects/national-seed-project'],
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
      <h2>Who has the power to determine if a student feels included at school?</h2>
      <p>
        Teachers, coaches, peers, and school policies all shape whether students feel included.
        How can educators make clubs, sports, and other extracurriculars more welcoming to
        students of all sexual orientations and gender identities?
      </p>

      <section>
        <h2>Why is change needed?</h2>
        <p>
          A student’s sense of belonging is shaped by what happens outside the classroom, too.
          School culture, support from staff, and opportunities for students to advocate for
          themselves all matter.
        </p>
        <article>
          <h3>Gender and Sexuality Alliances</h3>
          <p>
            GSAs give LGBTQ+ students space to connect with peers and advocate for themselves.
            In a 2025 study, LGBTQ+ advocacy and inclusive school policies were linked to
            students’ self-worth over the school year.
          </p>
          <SourceLinks names={['gsa']} />
        </article>
        <article>
          <h3>How coaches influence team culture</h3>
          <p>
            In a study of college coaches, coaches described using team conversations to
            advocate for LGBTQ+ inclusion. Schools can support coaches with the time and
            resources to have those conversations and respond when students are excluded.
          </p>
          <SourceLinks names={['coaches']} />
        </article>
      </section>

      <section id="issues">
        <h2>Where inequality shows up</h2>

        <article>
          <h3>Sexuality-Based Discrimination</h3>
          <p>
            Some states lack explicit statewide protections for LGBTQ+ students
            against bullying, discrimination, or both.
          </p>
          <ul>
            <li>Discrimination can include being left out of a club or sports team because of your sexual orientation.</li>
            <li>Protections against discrimination based on sexual orientation vary by state.</li>
          </ul>
        </article>

        <article>
          <h3>Safe School Laws Map</h3>
          <p>Use the anti-bullying and nondiscrimination tabs to compare state protections.</p>
          <figure className="content-figure">
          <a href="https://mapresearch.org/equality-map/safe-school-laws/">
            <img
              src={safeSchoolMap}
              alt="Open the interactive Safe School Laws map to compare protections by state"
              width={1956}
              height={908}
              loading="lazy"
            />
          </a>
          <figcaption>Tap or click the map to explore state protections.</figcaption>
        </figure>
          <SourceLinks names={['policies']} />
        </article>

        <article>
          <h3>Change? Help students lead</h3>
          <p>
            Sport Helps Everyone Make Allies started in a university sport management program.
            The student-led club gave members a place to discuss exclusion in sports, raise
            awareness, and advocate for change. Support from the institution helped make
            that work possible.
          </p>
          <SourceLinks names={['studentClub']} />
        </article>

        <article>
          <h3>Teachers’ gender assumptions shape attention, grades, and choices</h3>
          <ul>
            <li><strong>Classroom attention.</strong> Observational research cited by Sadker and Sadker and AAUW found that boys received more attention, longer wait time, and more specific feedback.</li>
            <li><strong>Advanced classes.</strong> Lavy and Sand found that teachers’ early gender biases affected girls’ later enrollment in advanced math.</li>
            <li><strong>Grades.</strong> Terrier found that boys received lower teacher-assigned grades relative to their performance on blindly graded assessments.</li>
          </ul>
          <SourceLinks names={['lavy', 'terrier']} />
        </article>

        <article>
          <h3>Teachers’ gender assumptions shape attention, grades, and choices</h3>
          <ul>
            <li><strong>Classroom attention.</strong> Observational research cited by Sadker and Sadker and AAUW found that boys received more attention, longer wait time, and more specific feedback.</li>
            <li><strong>Advanced classes.</strong> Lavy and Sand found that teachers’ early gender biases affected girls’ later enrollment in advanced math.</li>
            <li><strong>Grades.</strong> Terrier found that boys received lower teacher-assigned grades relative to their performance on blindly graded assessments.</li>
          </ul>
          <SourceLinks names={['lavy', 'terrier']} />
        </article>

        <article>
          <h3>Students learn about gender from who appears in the books</h3>
          <ul>
            <li>In a study of 3,280 children’s books published between 1960 and 2020, animal protagonists in fiction were about three times as likely to be male.</li>
            <li>A study of 247 popular picture books for children under five found that among books with a single-gender lead, 94 starred boys and 48 starred girls (Lewis et al., 2022).</li>
            <li>A study of 1,255 textbooks from 34 countries found that words referring to men appeared more than twice as often as words referring to women (PLOS One, 2024).</li>
          </ul>
          <figure className="content-figure">
            <img
              src={pictureBookLeads}
              alt="Among picture books with a single-gender lead, 94 had boy leads and 48 had girl leads."
              width={1296}
              height={657}
              loading="lazy"
            />
          </figure>
          <SourceLinks names={['books']} />
        </article>

        <article>
          <h3>Gender bias in school dress codes</h3>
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
          <SourceLinks names={['dress', 'keenan']} />
        </article>

        <article>
          <h3>Gender inequity in school athletics</h3>
          <p>
            If boys’ teams usually get first choice of gym time, girls’ teams may have to
            practice later, when it can be harder for students to arrange a ride home.
            Facilities matter, too. At Bothell High School, federal investigators found
            lights at the boys’ baseball field and none at the girls’ softball field.
            Lights affect when teams can play.
          </p>
          <figure className="content-figure">
          <img
            src={athleticsPhoto}
            alt="Baseball and softball fields"
            width={800}
            height={533}
            loading="lazy"
          />
        </figure>
          <SourceLinks names={['bothell']} />
        </article>
      </section>

      <section id="changes">
        <h2>The reform: National SEED Project</h2>

        <article>
          <h3>How SEED tries to change schools</h3>
          <p>
            Peggy McIntosh founded the National SEED Project (Seeking Educational Equity
            and Diversity) in 1987 at the Wellesley Centers for Women.
          </p>
          <ol>
            <li><strong>Train people who already work at the school.</strong> The National SEED Project trains educators to lead recurring seminars with colleagues.</li>
            <li><strong>Look at daily decisions.</strong> Staff share experiences and discuss how assumptions about gender, race, and power shape school practices.</li>
            <li><strong>Use what staff learn.</strong> Teachers, including PE teachers, can examine dress-code enforcement and how teams get practice time, equipment, and space.</li>
          </ol>
          <p>
            Emily Style’s idea of <em>windows and mirrors</em> asks educators to give students
            chances to see their own experiences reflected in what they learn and to understand
            experiences different from their own.
          </p>
          <SourceLinks names={['seed', 'seedHistory']} />
        </article>

        <article>
          <h3>What SEED looked like in Fairport, New York</h3>
          <p>
            In 2015–16, three trained educators led monthly seminars with 13 teachers.
            They discussed gender, sexual orientation, and other topics using readings,
            videos, and personal stories. By 2018–19, paraprofessionals and office staff
            could participate. Teachers pushed for the program and district leaders
            supported its expansion.
          </p>
          <SourceLinks names={['fairport']} />
        </article>

        <article>
          <h3>How and where SEED has been used</h3>
          <p>
            The Wellesley Centers for Women reported that more than 1,800 educators had
            trained as SEED leaders by 2008. A grant supported SEED groups in 18 high-need
            public schools from 2011 to 2014. Expanding the program takes staff buy-in,
            time for recurring seminars, and funding.
          </p>
          <SourceLinks names={['seedHistory']} />
        </article>
      </section>

      <section id="progress">
        <h2>What SEED can change, and what we’d measure</h2>
        <p>
          Recurring seminars give staff time to revisit problems and hear different perspectives.
          That takes time, resources, and staff participation. Fairport documented expanded
          staff participation, and the district was still working on a formal evaluation in 2018.
        </p>
        <p>To see whether school practices improve, compare student experiences before and after a change.</p>
        <ul>
          <li><strong>Belonging.</strong> Ask students whether they feel supported, know how to report harassment, and feel welcome joining a team or club.</li>
          <li><strong>Class time.</strong> Count informal dress-code removals as well as suspensions, and look for patterns by gender and race.</li>
          <li><strong>Athletics.</strong> Compare teams’ equipment, facilities, and practice schedules.</li>
          <li><strong>Classroom opportunities.</strong> Review who is encouraged to take advanced classes and whose experiences appear in assigned materials.</li>
        </ul>
      </section>

      <section id="sources">
        <h2>Sources</h2>
        <p>Gender and Sexual Diversity, a class presentation by Brooklyn, Daniel, Emily, and Vedika.</p>
        <SourceLinks names={Object.keys(sources)} />

      </section>
    </main>
  )
}
