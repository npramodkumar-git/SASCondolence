(() => {
  const GET_COMMENTS_API_URL = "https://reports.remaap.com/SASCondolence/api/condolence/GetAllComments";
  const POST_COMMENT_API_URL = "https://reports.remaap.com/SASCondolence/api/condolence/PostComments";

  async function hitOnPageLoad() {
    try {
      const response = await fetch(GET_COMMENTS_API_URL, {
        method: "GET"
      });

      if (!response.ok) {
        throw new Error(`GET API failed with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Condolence GET API error:", error);
      throw error;
    }
  }

  async function submitCondolence(name, message) {
    try {
      const response = await fetch(POST_COMMENT_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          message
        })
      });

      if (!response.ok) {
        throw new Error(`POST API failed with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Condolence POST API error:", error);
      throw error;
    }
  }

  window.condolenceService = {
    hitOnPageLoad,
    submitCondolence
  };
})();
