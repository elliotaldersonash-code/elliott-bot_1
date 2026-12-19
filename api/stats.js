export default async function handler(req, res) {
  res.status(200).json({
    users: 15355,
    hits: 0,
    uptime: process.uptime(),
    time: new Date().toISOString(),
  });
}
