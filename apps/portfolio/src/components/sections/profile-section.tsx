type ProfileSectionProps = {
  profile: { index: string; title: string; description: string };
  skills: ReadonlyArray<{ title: string; detail: string }>;
};

export function ProfileSection({ profile, skills }: ProfileSectionProps) {
  return (
    <section className="profile-background">
      <div className="section alt" id="profile">
        <div className="container">
          <div className="profile-layout">
            <div className="profile-photo-wrap">
              <Image
                className="profile-photo"
                src={profilePhoto}
                alt="Kai Chen profile portrait"
                sizes="(max-width: 850px) 240px, 320px"
              />
            </div>
            <div>
              <span className="section-index">{profile.index}</span>
              <h2>
                {profile.title.split("\n").map((line, index) => (
                  <span key={line}>
                    {index > 0 && <br />}
                    {line}
                  </span>
                ))}
              </h2>
              <p className="lead">
                {profile.description.split("\n").map((line, index) => (
                  <span key={line}>
                    {index > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>
          <div className="skill-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.title}>
                <strong>{skill.title}</strong>
                <span>{skill.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
import Image from "next/image";
import profilePhoto from "@/image/me.png";
