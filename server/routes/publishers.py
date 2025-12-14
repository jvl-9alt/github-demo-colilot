"""
This module defines the Flask routes for publisher-related API endpoints.
Provides endpoints to retrieve publisher information.
"""
from flask import jsonify, Response, Blueprint
from models import db, Publisher

# Create a Blueprint for publishers routes
publishers_bp = Blueprint('publishers', __name__)

@publishers_bp.route('/api/publishers', methods=['GET'])
def get_publishers() -> Response:
    """
    Retrieve all publishers with their id and name.
    
    Returns:
        Response: JSON response containing a list of publishers with id and name fields
    """
    # Query all publishers
    publishers_query = db.session.query(Publisher).all()
    
    # Convert the results to dict with only id and name
    publishers_list = [{'id': publisher.id, 'name': publisher.name} for publisher in publishers_query]
    
    return jsonify(publishers_list)
