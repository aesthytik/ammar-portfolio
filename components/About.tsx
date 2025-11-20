export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-8">
          About Me
        </h2>
        <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300">
          <p>
            I&apos;m an MBA candidate at Birmingham City University with a strong academic background 
            in Industrial Chemistry and a growing expertise in business operations, SEO, and data analytics. 
            My journey has taken me from scientific research to strategic business roles across India, 
            Saudi Arabia, and the UK.
          </p>
          <p>
            With hands-on experience in SEO strategy, inventory management, and international project 
            coordination, I bring a unique blend of analytical thinking and practical business acumen. 
            I&apos;ve successfully increased organic reach by 35%, improved inventory accuracy by 18%, 
            and coordinated high-profile events with over 120 VIP attendees.
          </p>
          <p>
            Beyond my professional pursuits, I&apos;m passionate about mentoring, public speaking, and 
            cross-cultural collaboration. I&apos;m fluent in English and Hindi, with conversational 
            Arabic, enabling me to work effectively in diverse international environments.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="p-6 border-2 border-black dark:border-white">
            <h3 className="text-2xl font-bold mb-2 text-black dark:text-white">3+</h3>
            <p className="text-gray-700 dark:text-gray-300">Years Experience</p>
          </div>
          <div className="p-6 border-2 border-black dark:border-white">
            <h3 className="text-2xl font-bold mb-2 text-black dark:text-white">35%</h3>
            <p className="text-gray-700 dark:text-gray-300">Organic Reach Increase</p>
          </div>
          <div className="p-6 border-2 border-black dark:border-white">
            <h3 className="text-2xl font-bold mb-2 text-black dark:text-white">3</h3>
            <p className="text-gray-700 dark:text-gray-300">Languages Spoken</p>
          </div>
        </div>
      </div>
    </section>
  );
}
