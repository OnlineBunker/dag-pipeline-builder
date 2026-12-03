import unittest
from main import Edge, Node, is_dag, parse_pipeline, PipelinePayload


class TestPipelineParser(unittest.TestCase):
    def test_empty_pipeline_is_dag(self):
        result = parse_pipeline(PipelinePayload(nodes=[], edges=[]))
        self.assertEqual(result, {"num_nodes": 0, "num_edges": 0, "is_dag": True})

    def test_acyclic_pipeline(self):
        nodes = [Node(id="a"), Node(id="b"), Node(id="c")]
        edges = [
            Edge(id="e1", source="a", target="b"),
            Edge(id="e2", source="b", target="c"),
        ]
        self.assertTrue(is_dag(nodes, edges))

    def test_cyclic_pipeline(self):
        nodes = [Node(id="a"), Node(id="b")]
        edges = [
            Edge(id="e1", source="a", target="b"),
            Edge(id="e2", source="b", target="a"),
        ]
        self.assertFalse(is_dag(nodes, edges))

    def test_self_loop_is_not_dag(self):
        nodes = [Node(id="a")]
        edges = [Edge(id="e1", source="a", target="a")]
        self.assertFalse(is_dag(nodes, edges))


if __name__ == "__main__":
    unittest.main()
