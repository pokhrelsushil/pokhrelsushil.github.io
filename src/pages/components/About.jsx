import React from "react";
import { Tweet } from "react-tweet";
import XTimeline from "../../components/XTimeline";
import profileImage from "../../assets/sushilpokhrel1.png";

class TweetBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn(`Tweet ${this.props.id} failed to render:`, err);
  }
  render() {
    if (this.state.failed) {
      return (
        <a
          href={`https://x.com/i/status/${this.props.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block p-4 border border-gray-200 rounded-lg text-blue-600 hover:bg-gray-50"
        >
          View this post on X →
        </a>
      );
    }
    return this.props.children;
  }
}

const TWEET_IDS = [
  "2081916313912344695",
  "2060033555208577106",
  "2057824543700353432",
];

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen w-full bg-gray-50 py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            About
          </h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        {/* Full-width two-column layout: content (left) + twitter (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT: All About content */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-12 min-w-0">
            {/* About Me */}
            <div className="space-y-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 border-b-2 border-gray-200 pb-3">
                About Me
              </h2>

              <div className="flex justify-center lg:justify-start">
                <div className="relative w-full max-w-md">
                  <div className="absolute inset-0 bg-blue-600 opacity-10 blur-2xl rounded-2xl"></div>
                  <div className="relative rounded-xl overflow-hidden border-2 border-gray-200 shadow-xl">
                    <img
                      src={profileImage}
                      alt="Sushil Pokhrel"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                I am an interdisciplinary researcher working where robotics,
                machine learning, quantum computing, materials science and
                engineering, and chemical, electrical and biomedical
                engineering meet. My research connects theory with practice:
                I take ideas from first principles to working applications,
                drawing on more than one field at a time to tackle complex
                real-world challenges.
              </p>
            </div>

            {/* Research Interests */}
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 border-b-2 border-gray-200 pb-3">
                Research Interests
              </h2>

              <ul className="space-y-3 text-gray-700">
                {[
                  "Human–AI Interaction (HRI, HCI), autonomous agents",
                  "Deep Learning, Reinforcement Learning, Lifelong Learning & Natural Language Processing ",
                  "Robotics, Robot Learning & Control Theory",
                  "Quantum Computing",
                  "Complex & Cyber-Physical Systems",
                  "Materials Science & Engineering, Chemical & Biomedical Engineering, Computing",
                ].map((item) => (
                  <li key={item} className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3"></span>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Collaboration */}
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
              <p className="text-lg text-gray-700 leading-relaxed">
                For comprehensive details regarding my research background,
                professional experience, and project portfolio, or to discuss
                potential collaborations, please contact me directly with your
                specific area of interest through DMs or Emails.
              </p>
            </div>

            {/* Beyond Research */}
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 border-b-2 border-gray-200 pb-3">
                Beyond Research
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Beyond the lab, I conduct ongoing field studies in football (or
                soccer, depending on which side of the Atlantic I am standing
                on). The findings remain inconclusive, so the experiments
                continue every weekend. Off the pitch, I keep testing strategy
                in other games, where every loss counts as valuable negative
                data.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                I am also a keen traveller and treat every trip and excursion
                as an exploratory study. The sampling method is mostly
                "wherever the trail leads", the data collection is highly
                subjective, and the detours are frequent, though they usually
                turn out to be the best part of the results.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                In the kitchen, I run small-scale experiments in applied
                chemistry, with a focus on authentic dishes cooked the way they
                are made at home. The original recipe serves as the control
                group. Not every trial is reproducible, but most of them are
                edible, and the best ones are always shared.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                And when the experiments are done, a good book keeps the
                curiosity running and the next hypothesis coming.
              </p>
            </div>
          </div>

          {/* RIGHT: Twitter feed (sticky, does not overlap) */}
          <aside className="lg:col-span-4 xl:col-span-3 min-w-0">
            <div className="lg:sticky lg:top-24 space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 border-b-2 border-gray-200 pb-3">
                Latest Updates
              </h3>

              <div
                className="
                  w-full
                  max-h-[70vh]
                  overflow-y-auto
                  bg-white
                  rounded-lg
                  shadow-lg
                  border border-gray-200
                  scrollbar-thin
                  scrollbar-thumb-gray-400
                  scrollbar-track-gray-100
                "
                style={{ scrollbarWidth: "thin" }}
              >
                <XTimeline
                  username="sushilpokhrel"
                  fallback={
                    <div className="tweet-list p-4 space-y-6">
                      {TWEET_IDS.map((id) => (
                        <TweetBoundary key={id} id={id}>
                          <Tweet id={id} />
                        </TweetBoundary>
                      ))}
                    </div>
                  }
                />
              </div>

              <a
                href="https://x.com/sushilpokhrel"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
              >
                Follow on X →
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* Scrollbar Styles */}
      <style>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #f3f4f6;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #9ca3af;
          border-radius: 10px;
        }
        /* react-tweet keeps Like/Reply/Copy link on one line; wrap them in the narrow sidebar. */
        .tweet-list [class*="_actions_"] {
          flex-wrap: wrap;
          row-gap: 0.25rem;
        }
      `}</style>
    </section>
  );
};

export default About;
