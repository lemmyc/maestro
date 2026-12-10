import type { CSSProperties } from 'react';
import { LogoMark, Wordmark } from '../components/Logo';
import { Staff } from '../components/Staff';
import { Vine, type Outcome } from '../components/Vine';
import { VineRule } from '../components/VineRule';
import { CHAPTERS, type Chapter } from '../content/chapters';
import { LETTERS, SOLFEGE } from '../music/staff';
import { Link } from '../router';
import './Landing.css';

const PRACTICE = '/doc-not';

function MiniKeys() {
  return (
    <div className="mini-keys" aria-hidden="true">
      {SOLFEGE.map((vi, i) => (
        <span key={vi} className="mini-key" style={{ '--tone': `var(--note-${i})` } as CSSProperties}>
          <b>{vi}</b>
          <i className="latin">{LETTERS[i]}</i>
        </span>
      ))}
    </div>
  );
}

function OpenChapter({ c }: { c: Chapter }) {
  return (
    <li className="chapter chapter--open">
      <div className="chapter__head">
        <span className="chapter__num latin">{c.numeral}</span>
        <h3 className="chapter__title">{c.title}</h3>
        <span className="chapter__tempo">{c.tempo}</span>
        <span className="chapter__status chapter__status--open">Đang mở</span>
      </div>
      <div className="chapter__body">
        <div className="chapter__text">
          <p>{c.summary}</p>
          <Link href={c.href!} className="btn btn--primary">
            Vào học {c.title}
          </Link>
        </div>
        <figure className="chapter__demo">
          <Staff clef="treble" notes={[4]} range={{ low: -2, high: 10 }} size="sm" label="Ví dụ: khuông khóa sol có một nốt trên dòng 3" />
          <MiniKeys />
          <figcaption>Màn luyện của chương I</figcaption>
        </figure>
      </div>
    </li>
  );
}

function PlannedChapter({ c }: { c: Chapter }) {
  return (
    <li className="chapter chapter--planned">
      <div className="chapter__head">
        <span className="chapter__num latin">{c.numeral}</span>
        <h3 className="chapter__title">{c.title}</h3>
        <span className="chapter__tempo">{c.tempo}</span>
        <span className="chapter__status">Dự định</span>
      </div>
      <p className="chapter__summary">{c.summary}</p>
    </li>
  );
}

/** Labels placed under notes at the same horizontal fractions the Staff uses. */
function NoteLabels({ items }: { items: [number, string][] }) {
  return (
    <figcaption className="note-labels">
      {items.map(([x, label]) => (
        <span key={label + x} style={{ left: `${x * 100}%` }}>
          {label}
        </span>
      ))}
    </figcaption>
  );
}

const SAMPLE_LAP: Outcome[] = ['fast', 'fast', 'slow', 'wrong', 'fast', 'fast', 'slow', 'fast', 'wrong', 'fast', 'fast'];

export function Landing() {
  return (
    <div className="landing">
      <header className="landing__bar">
        <Link href="/" className="landing__brand" aria-label="Maestro, trang chủ">
          <Wordmark size={40} />
        </Link>
        <nav className="landing__nav" aria-label="Mục trên trang">
          <a href="#chuong-trinh">Chương trình</a>
          <a href="#phuong-phap">Phương pháp</a>
          <a href="#cai-dat">Cài lên máy</a>
        </nav>
        <Link href={PRACTICE} className="btn btn--small">
          Vào học
        </Link>
      </header>

      <main>
        <section className="programme" aria-labelledby="hero-title">
          <div className="programme__frame">
            <div className="programme__intro">
              <LogoMark size={230} className="programme__art" />
              <h1 id="hero-title" className="programme__title">
                Tự học piano, từng chương một.
              </h1>
              <p className="programme__lead">
                Bạn học theo giáo trình, Maestro luyện cùng bạn mỗi ngày vài phút ngay trên điện thoại. Chương đầu tiên: đọc nốt khóa sol và khóa fa.
              </p>
              <VineRule />
            </div>

            <h2 id="chuong-trinh" className="programme__h">Chương trình</h2>
            <ol className="chapters">
              {CHAPTERS.map((c) => (c.status === 'open' ? <OpenChapter key={c.id} c={c} /> : <PlannedChapter key={c.id} c={c} />))}
            </ol>
          </div>
        </section>

        <section id="phuong-phap" className="notes" aria-labelledby="notes-title">
          <h2 id="notes-title" className="section-title">Ghi chú chương trình</h2>
          <p className="section-lead">Ba ý đứng sau mỗi lượt luyện, để vài phút mỗi ngày thành tiến bộ thật.</p>

          <article className="note">
            <div className="note__text">
              <h3>Ba nốt mốc</h3>
              <p>
                Thay vì đếm dòng từ dưới lên, bạn thuộc thật chắc vài nốt mốc: Sol trên dòng 2 khóa sol, Fa trên dòng 4 khóa fa, và Đô giữa. Nốt nào cũng đọc được bằng khoảng cách tới mốc gần nhất. Khi bạn trả lời sai, Maestro chỉ ra mốc ấy và số bậc.
              </p>
            </div>
            <figure className="note__fig note__fig--landmarks">
              <div>
                <Staff clef="treble" notes={[-2, 2]} noteX={[0.45, 0.75]} range={{ low: -2, high: 8 }} size="sm" label="Khóa sol: Đô giữa và Sol mốc" />
                <NoteLabels items={[[0.45, 'Đô giữa'], [0.75, 'Sol mốc']]} />
              </div>
              <div>
                <Staff clef="bass" notes={[6, 10]} noteX={[0.45, 0.75]} range={{ low: 0, high: 10 }} size="sm" label="Khóa fa: Fa mốc và Đô giữa" />
                <NoteLabels items={[[0.45, 'Fa mốc'], [0.75, 'Đô giữa']]} />
              </div>
            </figure>
          </article>

          <article className="note note--flip">
            <div className="note__text">
              <h3>Nốt yếu quay lại nhiều hơn</h3>
              <p>
                Mỗi nốt có một hộp ghi nhớ riêng. Đúng và nhanh thì nốt lên hộp, sai thì về hộp đầu. Lượt luyện sau ưu tiên những nốt bạn còn chậm hoặc hay nhầm, và nốt sai được hỏi lại ngay trong lượt.
              </p>
            </div>
            <figure className="note__fig note__fig--vine">
              <Vine total={12} outcomes={SAMPLE_LAP} height={96} />
              <figcaption className="legend">
                <span><i className="legend__leaf" />Đúng, nhanh</span>
                <span><i className="legend__bud" />Đúng, chậm</span>
                <span><i className="legend__flower" />Sai</span>
              </figcaption>
              <p className="note__aside">Ví dụ một lượt luyện: dây leo mọc thêm một đốt sau mỗi câu.</p>
            </figure>
          </article>

          <article className="note">
            <div className="note__text">
              <h3>Nhanh mới là thuộc</h3>
              <p>
                Đúng thôi chưa đủ. Một nốt được tính là thuộc khi bạn gọi tên dưới 2 giây. Mỗi lượt chỉ 20 nốt, khoảng 2 tới 3 phút, để bạn luyện được nhiều lần trong ngày.
              </p>
            </div>
            <figure className="note__fig note__fig--speed" aria-label="Thang thời gian trả lời từ 0 đến 4 giây, ngưỡng thuộc ở 2 giây">
              <div className="speed">
                <div className="speed__track">
                  <span className="speed__fluent" />
                  <span className="speed__mark" style={{ left: '50%' }} />
                </div>
                <div className="speed__ticks latin" aria-hidden="true">
                  <span>0</span><span>1</span><span>2 giây</span><span>3</span><span>4</span>
                </div>
              </div>
              <figcaption>Vùng xô thơm: đã thuộc</figcaption>
            </figure>
          </article>
        </section>

        <section className="book" aria-labelledby="book-title">
          <VineRule flip />
          <h2 id="book-title" className="section-title">Theo đúng trang sách bạn đang học</h2>
          <p className="book__text">
            Méthode Rose mở thêm nốt mới qua từng trang. Bạn chọn nốt thấp nhất và cao nhất cho mỗi khóa, Maestro chỉ hỏi trong dải đó, và bạn nới dải khi sách tiến lên.
          </p>
          <figure className="book__fig">
            <Staff clef="treble" notes={[-2, 10]} noteX={[0.42, 0.78]} range={{ low: -4, high: 12 }} size="sm" label="Dải nốt từ Đô giữa đến La năm" />
            <NoteLabels items={[[0.42, 'Thấp nhất: Đô giữa'], [0.78, 'Cao nhất: La5']]} />
          </figure>
        </section>

        <section id="cai-dat" className="install" aria-labelledby="install-title">
          <h2 id="install-title" className="section-title">Mang theo bên mình</h2>
          <p className="section-lead">Thêm Maestro ra màn hình chính để mở như một ứng dụng.</p>
          <div className="install__ways">
            <div className="install__way">
              <h3>iPhone, iPad</h3>
              <ol>
                <li>Mở Maestro bằng Safari.</li>
                <li>Bấm nút Chia sẻ.</li>
                <li>Chọn “Thêm vào MH chính”.</li>
              </ol>
            </div>
            <div className="install__way">
              <h3>Android</h3>
              <ol>
                <li>Mở Maestro bằng Chrome.</li>
                <li>Bấm menu ba chấm.</li>
                <li>Chọn “Thêm vào màn hình chính”.</li>
              </ol>
            </div>
          </div>
          <ul className="install__facts">
            <li>Miễn phí</li>
            <li>Không cần tài khoản</li>
            <li>Tiến độ lưu ngay trên máy của bạn</li>
          </ul>
        </section>

        <section className="finale" aria-labelledby="finale-title">
          <LogoMark size={120} />
          <h2 id="finale-title" className="finale__title">Mở chương I và đọc nốt đầu tiên.</h2>
          <Link href={PRACTICE} className="btn btn--primary">
            Vào học Đọc nốt
          </Link>
        </section>
      </main>

      <footer className="landing__foot">
        <p>
          Chữ: LINE Seed Sans (LY Corporation) và Montserrat. Ký hiệu nhạc: Bravura (Steinberg). Cùng giấy phép SIL Open Font License.
        </p>
        <p>
          Méthode Rose là giáo trình của Ernest van de Velde. Maestro là công cụ luyện tập độc lập, không liên kết với nhà xuất bản.
        </p>
      </footer>
    </div>
  );
}
