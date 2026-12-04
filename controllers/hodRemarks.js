async function hodRemarks(req, res) {
    try {
        const {approved, remarks} = req.body;

    } catch (err) {
        console.log()
        res.status(500).json({message: "There is an error while posting HOD remarks!"})
    }
}