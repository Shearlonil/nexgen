import { team } from "../../utils/data";

export default function Team() {
    return (
        <section className="section bg-gray-50">
            <div className="container">
                {/* Header */}
                <div className="text-center mb-16 lg:mb-20 xl:mb-24">
                    <div className="section-badge">Our Team</div>
                    <h2 className="section-title mb-6 lg:mb-8">Meet the Experts</h2>
                    <p className="text-gray-600 text-base lg:text-lg xl:text-xl max-w-2xl mx-auto">
                        Our certified professionals bring decades of combined experience
                        and a genuine passion for automotive excellence.
                    </p>
                </div>

                {/* Team Grid */}
                <div className="row g-4 mb-4">
                    {team.map((member) => (
                        <div key={member.name} className="col-12 md:col-6 lg:col-3">
                            <div className="team-card p-4">
                                <div className="img-container mb-4 lg:mb-6">
                                    <img src={member.image} alt={member.name} className="team-image" />
                                </div>
                                <h3 className="team-name text-base lg:text-lg xl:text-xl">{member.name}</h3>
                                <p className="team-role text-sm lg:text-base">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
