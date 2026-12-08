
const clients = [
  { id: 1, name: "Midas Hospital" },
  { id: 2, name: "WCL Nagpur" },
  { id: 3, name: "Kothari Jewellers" },
  { id: 4, name: "DBS Bank" },
  { id: 5, name: "7 Star Multispeciality Hospital" },
  { id: 6, name: "Trupati Logitech Group" },
  { id: 7, name: "Premier Builders" },
  { id: 8, name: "Elite Events" },
];

export default function TrustedClients() {
  return (
    <section className="trusted-clients-section">

      <div className="trusted-clients-container">

        {/* Section Heading */}

        <div className="trusted-clients-intro">

          <h2 className="trusted-clients-heading">
            Trusted by Leading Names
          </h2>

          <p className="trusted-clients-subtitle">
            We're honored to serve distinguished clients
            across various sectors
          </p>

        </div>

        {/* Client Names */}

        <div className="trusted-clients-grid">

          {clients.map((client) => (
            <div
              key={client.id}
              className="trusted-client-item"
            >

              <span className="trusted-client-name">
                {client.name}
              </span>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
