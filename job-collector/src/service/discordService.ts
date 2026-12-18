const createJobEmbed = (job: {
    jobId: string;
    title: string;
    company: string;
    location: string;
    salary: string;
    url: string;
    datePost: string;
    logo: string;
}) => {
    return {
        description: `**${job.title}**`,

        ...(job.logo
            ? {
                thumbnail: {
                    url: job.logo
                }
            }
            : {}),

        fields: [
            {
                name: "🏢 Company",
                value: job.company || "Not specified",
                inline: true
            },
            {
                name: "📍 Location",
                value: job.location || "Not specified",
                inline: true
            },
            {
                name: "💰 Salary",
                value: job.salary || "Not specified",
                inline: true
            },
            {
                name: "\u200B",
                value: `[🔗 View Job](${job.url})`,
                inline: false
            }
        ],

        footer: {
            text: `Job ID: ${job.jobId}`
        },

        timestamp: new Date().toISOString()
    };
};


export const sendJobNotification = async (job: {
    jobId: string;
    title: string;
    company: string;
    location: string;
    salary: string;
    url: string;
    datePost: string;
    logo: string;
}) => {

    const webhookUrl = process.env.DISCORD_WEBHOOK_URL ;

    if (!webhookUrl) {
        throw new Error("Discord webhook URL is not defined");
    }

    const embed = createJobEmbed(job);

    const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "Job Collector",
            embeds: [embed]
        })
    });

    if (!response.ok) {
        throw new Error(
            `Discord webhook failed: ${response.status}`
        );
    }
};