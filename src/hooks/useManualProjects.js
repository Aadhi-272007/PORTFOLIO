import { useEffect, useState } from "react";
import { listManualProjects } from "@/lib/server-fns";

export function useManualProjects({ includeHidden = false } = {}) {
  const [state, setState] = useState({ projects: [], loading: true });

  useEffect(() => {
    let active = true;

    listManualProjects({ data: { includeHidden } })
      .then((projects) => {
        if (active) {
          setState({
            projects: Array.isArray(projects) ? projects : [],
            loading: false,
          });
        }
      })
      .catch(() => {
        if (active) setState({ projects: [], loading: false });
      });

    return () => {
      active = false;
    };
  }, [includeHidden]);

  return state;
}
