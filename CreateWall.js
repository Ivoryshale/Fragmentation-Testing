export default function CreateWall(Canvas, Width, Height, FragmentWidth, FragmentHeight, Randomness) {
    let CanvasContext = Canvas.getContext("2d");

    let Fragments = [];
    
    for (let Row = 0; Row < Height; Row++) {
        for (let Column = 0; Column < Width; Column++) {
            let Fragment = [];
            Fragment.X = Column;
            Fragment.Y = Row;
            Fragments.push(Fragment);
    
            let FragmentIndex = Fragments.length - 1;
    
            //Verticies
            for (let VertexCount = 0; VertexCount < 4; VertexCount++) {
                let Vertex = {};
    
                //Connections
                if (Row > 0 && (VertexCount == 0 || VertexCount == 1)) {
    				let TopConnection = Fragments[FragmentIndex - Width];
                    let ConnectedVertex = TopConnection[2]
                    if (VertexCount == 0) {
                        ConnectedVertex = TopConnection[3]
                    };
    
    				Vertex.X = ConnectedVertex.X;
    				Vertex.Y = ConnectedVertex.Y -1;
    			} else if (Column > 0 && (VertexCount == 0 || VertexCount == 3)) {
    			    let LeftConnection = Fragments[FragmentIndex - 1];
    				let ConnectedVertex = LeftConnection[2]
                    if (VertexCount == 0) {
                        ConnectedVertex = LeftConnection[1]
                    };
    
                    Vertex.X = ConnectedVertex.X - 1;
                    Vertex.Y = ConnectedVertex.Y;
    			} else {
    				Vertex.X = [0, 1, 1, 0][VertexCount] + (Math.random() * Randomness * 0.5 * [-1, 1, 1, -1][VertexCount]);
    				Vertex.Y = [0, 0, 1, 1][VertexCount] + (Math.random() * Randomness * 0.5 * [-1, -1, 1, 1][VertexCount]);
    			}
    
    			Fragment.push(Vertex);
                
            };
        };
    };
    
    
    //Render
    for (let FragmentCount = 0; FragmentCount < Fragments.length; FragmentCount++) {
        CanvasContext.beginPath();
        for (let VertexCount = 0; VertexCount < 4; VertexCount++) {
            CanvasContext.lineTo((Fragments[FragmentCount][VertexCount].X + Fragments[FragmentCount].X)*FragmentWidth, (Fragments[FragmentCount][VertexCount].Y + Fragments[FragmentCount].Y)*FragmentHeight);
        };
        
        CanvasContext.closePath();
        CanvasContext.lineWidth = 2;
        CanvasContext.strokeStyle = "black";
        CanvasContext.stroke();
    };
};
