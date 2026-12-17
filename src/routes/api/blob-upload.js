import { createFileRoute } from "@tanstack/react-router";
import { handleUpload } from "@vercel/blob/client";
import { requireAdmin } from "@/lib/admin-auth.server";

export const Route = createFileRoute("/api/blob-upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();

          const result = await handleUpload({
            body,
            request,
            onBeforeGenerateToken: async (pathname) => {
              await requireAdmin();

              if (!String(pathname).startsWith("projects/")) {
                throw new Error("Invalid upload path.");
              }

              return {
                allowedContentTypes: [
                  "image/jpeg",
                  "image/png",
                  "image/webp",
                  "image/gif",
                ],
                maximumSizeInBytes: 5 * 1024 * 1024,
                addRandomSuffix: true,
                tokenPayload: JSON.stringify({ purpose: "portfolio-project-image" }),
              };
            },
            onUploadCompleted: async () => {
              // The project image URL is saved when the admin submits the project form.
            },
          });

          return Response.json(result);
        } catch (error) {
          const unauthorized = error?.message === "Unauthorized";

          return Response.json(
            { error: unauthorized ? "Sign in as the site owner to upload images." : "Image upload could not be authorised." },
            { status: unauthorized ? 401 : 400 }
          );
        }
      },
    },
  },
});
